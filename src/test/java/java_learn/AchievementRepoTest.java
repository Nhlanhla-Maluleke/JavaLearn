package java_learn;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.sql.DataSource;
import java.sql.*;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AchievementRepoTest
{
    @Mock private DataSource dataSource;
    @Mock private Connection connection;
    @Mock private PreparedStatement preparedStatement;
    @Mock private ResultSet resultSet;

    // ---------- CREATE ----------

    @Test
    void create_insertsValidAchievement_andReturnsGeneratedId() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString(), eq(Statement.RETURN_GENERATED_KEYS)))
                .thenReturn(preparedStatement);
        when(preparedStatement.getGeneratedKeys()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(true);
        when(resultSet.getLong(1)).thenReturn(42L);

        AchievementRepo repo = new AchievementRepo(dataSource);
        Achievement created = repo.create("First Login", "Logged in for the first time").get();

        assertEquals(42L, created.getAchievementId());
        assertEquals("First Login", created.getTitle());
        verify(preparedStatement).setString(1, "First Login");
        verify(preparedStatement).setString(2, "Logged in for the first time");
        verify(preparedStatement).executeUpdate();
    }

    @Test
    void create_rejectsBlankName_withoutTouchingTheDatabase()
    {
        AchievementRepo repo = new AchievementRepo(dataSource);

        assertThrows(IllegalArgumentException.class, () -> repo.create("", "some description"));

        // Confirms invalid input is rejected BEFORE any DB call is even attempted
        verifyNoInteractions(dataSource);
    }

    @Test
    void grantToUser_handlesDuplicateGrant() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        // Simulates the composite PRIMARY KEY (user_id, achievement_id) rejecting a repeat grant
        when(preparedStatement.executeUpdate())
                .thenThrow(new SQLIntegrityConstraintViolationException("Duplicate entry"));

        AchievementRepo repo = new AchievementRepo(dataSource);

        assertThrows(DuplicateEntryException.class, () -> repo.grantToUser(1L, 2L));
    }

    // ---------- READ ----------

    @Test
    void findById_returnsCorrectObject_withAllFieldsMapped() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeQuery()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(true);
        when(resultSet.getLong("id")).thenReturn(7L);
        when(resultSet.getString("name")).thenReturn("Level 10");
        when(resultSet.getString("description")).thenReturn("Reached level 10");

        AchievementRepo repo = new AchievementRepo(dataSource);
        Optional<Achievement> result = repo.findById(7L);

        assertTrue(result.isPresent());
        assertEquals(7L, result.get().getAchievementId());
        assertEquals("Level 10", result.get().getTitle());
        assertEquals("Reached level 10", result.get().getDescription());
        verify(preparedStatement).setLong(1, 7L);
    }

    @Test
    void findById_returnsEmpty_whenAchievementDoesNotExist() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeQuery()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(false);

        AchievementRepo repo = new AchievementRepo(dataSource);
        Optional<Achievement> result = repo.findById(999L);

        assertTrue(result.isEmpty());
    }

    @Test
    void findByUserId_returnsMultipleAchievements_inQueryOrder() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeQuery()).thenReturn(resultSet);

        when(resultSet.next()).thenReturn(true, true, false);
        when(resultSet.getLong("id")).thenReturn(1L, 2L);
        when(resultSet.getString("name")).thenReturn("First Login", "Level 10");
        when(resultSet.getString("description")).thenReturn("desc1", "desc2");

        AchievementRepo repo = new AchievementRepo(dataSource);
        List<Achievement> result = repo.findByUserId(5L);

        // The SQL has ORDER BY ua.earned_at, so we assert the list preserves
        // exactly the order the (mocked) ResultSet produced rows in
        assertEquals(2, result.size());
        assertEquals("First Login", result.get(0).getTitle());
        assertEquals("Level 10", result.get(1).getTitle());
    }

    @Test
    void findByUserId_returnsEmptyList_whenUserHasNoAchievements() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeQuery()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(false);

        AchievementRepo repo = new AchievementRepo(dataSource);
        List<Achievement> result = repo.findByUserId(999L);

        assertTrue(result.isEmpty());
    }

    // ---------- UPDATE ----------

    @Test
    void update_updatesExistingAchievement() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeUpdate()).thenReturn(1); // 1 row affected = success

        AchievementRepo repo = new AchievementRepo(dataSource);
        Achievement created = repo.create("title", "description").get();
        Achievement change = new Achievement(3L, "null", "null");
        assertDoesNotThrow(() -> repo.update(created));

        // Confirms the correct id ended up in the WHERE clause —
        // this is the unit-test-level guarantee that only ONE record is targeted.
        // Full proof that OTHER rows are untouched needs an integration test against real data.
        verify(preparedStatement).setLong(3, 3L);
        verify(preparedStatement).setString(1, change.getTitle());
        verify(preparedStatement).setString(2, change.getDescription());
    }

    @Test
    void update_throwsWhenAchievementDoesNotExist() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeUpdate()).thenReturn(0); // no matching row found

        AchievementRepo repo = new AchievementRepo(dataSource);
        Achievement created = repo.create("title", "description").get(); 
        // Ignore warning objected stored in DB on creation
        Achievement change = new Achievement(3L, "null", "null");

        // Check if we can alter an object that doesn't exist.
        assertThrows(NoSuchElementException.class, () -> repo.update(change));
    }

    // ---------- DELETE ----------

    @Test
    void deleteById_deletesExistingAchievement() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeUpdate()).thenReturn(1);

        AchievementRepo repo = new AchievementRepo(dataSource);
        assertDoesNotThrow(() -> repo.deleteById(4L));

        verify(preparedStatement).setLong(1, 4L);
        // "Can no longer be retrieved" is a real-data claim — confirmed by the
        // integration test's DELETE-then-findById sequence against a real DB.
    }

    @Test
    void deleteById_throwsWhenAchievementDoesNotExist() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeUpdate()).thenReturn(0);

        AchievementRepo repo = new AchievementRepo(dataSource);

        assertThrows(NoSuchElementException.class, () -> repo.deleteById(999L));
    }

    // ---------- SECURITY ----------

    @Test
    void findById_usesPreparedStatement_notPlainStatement() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeQuery()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(false);

        AchievementRepo repo = new AchievementRepo(dataSource);
        repo.findById(1L);

        // Confirms the code path goes through prepareStatement(...) — i.e. parameterized
        // SQL — and never calls connection.createStatement(), which would allow raw SQL text.
        verify(connection).prepareStatement(anyString());
        verify(connection, never()).createStatement();
    }

    @Test
    void create_treatsSqlInjectionAttemptAsPlainData() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString(), eq(Statement.RETURN_GENERATED_KEYS)))
                .thenReturn(preparedStatement);
        when(preparedStatement.getGeneratedKeys()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(true);
        when(resultSet.getLong(1)).thenReturn(1L);

        String maliciousInput = "'; DROP TABLE achievement; --";

        AchievementRepo repo = new AchievementRepo(dataSource);
        Achievement created = repo.create(maliciousInput, "description").get();

        // The key security assertion: the malicious string was passed as a
        // PARAMETER via setString(), never concatenated into the SQL text itself.
        // Because it's bound as data, MySQL treats it as a literal name string —
        // it can't break out and execute as a second statement.
        verify(preparedStatement).setString(1, maliciousInput);
        assertEquals(maliciousInput, created.getTitle());
    }
}