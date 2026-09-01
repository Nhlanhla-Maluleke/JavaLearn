package java_learn;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import javax.sql.DataSource;
import java.sql.*;
import java.util.NoSuchElementException;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserRepositoryTest
{
    @Mock private DataSource dataSource;
    @Mock private Connection connection;
    @Mock private PreparedStatement preparedStatement;
    @Mock private ResultSet resultSet;

    // ---------- CREATE ----------

    @Test
    void create_insertsValidUser_andReturnsGeneratedId() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString(), eq(Statement.RETURN_GENERATED_KEYS)))
                .thenReturn(preparedStatement);
        when(preparedStatement.getGeneratedKeys()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(true);
        when(resultSet.getLong(1)).thenReturn(10L);

        UserRepository repo = new UserRepository(dataSource);
        User created = repo.create("charisma", "hashed_pw", "STUDENT");

        assertEquals(10L, created.getUserId());
        assertEquals("charisma", created.getUsername());
        assertEquals(0, created.getXp());
        assertEquals(1, created.getLevel());
        verify(preparedStatement).setString(1, "charisma");
        verify(preparedStatement).setString(2, "hashed_pw");
        verify(preparedStatement).setString(3, "STUDENT");
    }

    @Test
    void create_rejectsBlankUsername_withoutTouchingTheDatabase()
    {
        UserRepository repo = new UserRepository(dataSource);

        assertThrows(IllegalArgumentException.class, () -> repo.create("", "hashed_pw", "STUDENT"));
        verifyNoInteractions(dataSource);
    }

    @Test
    void create_rejectsBlankPassword_withoutTouchingTheDatabase()
    {
        UserRepository repo = new UserRepository(dataSource);

        assertThrows(IllegalArgumentException.class, () -> repo.create("charisma", "", "STUDENT"));
        verifyNoInteractions(dataSource);
    }

    @Test
    void create_handlesDuplicateUsername() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString(), eq(Statement.RETURN_GENERATED_KEYS)))
                .thenReturn(preparedStatement);
        when(preparedStatement.executeUpdate())
                .thenThrow(new SQLIntegrityConstraintViolationException("Duplicate entry 'charisma'"));

        UserRepository repo = new UserRepository(dataSource);

        assertThrows(DuplicateEntryException.class, () -> repo.create("charisma", "hashed_pw", "STUDENT"));
    }

    // ---------- READ ----------

    @Test
    void findById_returnsCorrectObject_withAllFieldsMapped() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeQuery()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(true);
        when(resultSet.getLong("id")).thenReturn(5L);
        when(resultSet.getString("username")).thenReturn("charisma");
        when(resultSet.getString("password_hash")).thenReturn("hashed_pw");
        when(resultSet.getString("Achievement")).thenReturn("Winner deluxe");
        when(resultSet.getInt("xp_points")).thenReturn(150);
        when(resultSet.getInt("level")).thenReturn(3);

        UserRepository repo = new UserRepository(dataSource);
        Optional<User> result = repo.findById(5L);

        assertTrue(result.isPresent());
        User user = result.get();
        assertEquals(5L, user.getUserId());
        assertEquals("charisma", user.getUsername());
        assertEquals("hashed_pw", user.getPassword());
        assertEquals("Winner deluxe", user.getAchievment());
        assertEquals(150, user.getXp());
        assertEquals(3, user.getLevel());
        verify(preparedStatement).setLong(1, 5L);
    }

    @Test
    void findById_returnsEmpty_whenUserDoesNotExist() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeQuery()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(false);

        UserRepository repo = new UserRepository(dataSource);
        Optional<User> result = repo.findById(999L);

        assertTrue(result.isEmpty());
    }

    // ---------- UPDATE ----------

    @Test
    void updateXpAndLevel_updatesExistingUser() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeUpdate()).thenReturn(1);

        UserRepository repo = new UserRepository(dataSource);
        assertDoesNotThrow(() -> repo.updateXpAndLevel(5L, 200, 4));

        verify(preparedStatement).setInt(1, 200);
        verify(preparedStatement).setInt(2, 4);
        verify(preparedStatement).setLong(3, 5L); // confirms only this id is targeted
    }

    @Test
    void updateXpAndLevel_throwsWhenUserDoesNotExist() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeUpdate()).thenReturn(0);

        UserRepository repo = new UserRepository(dataSource);

        assertThrows(NoSuchElementException.class, () -> repo.updateXpAndLevel(999L, 100, 2));
    }

    // ---------- DELETE ----------

    @Test
    void deleteById_deletesExistingUser() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeUpdate()).thenReturn(1);

        UserRepository repo = new UserRepository(dataSource);
        assertDoesNotThrow(() -> repo.deleteById(5L));

        verify(preparedStatement).setLong(1, 5L);
    }

    @Test
    void deleteById_throwsWhenUserDoesNotExist() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeUpdate()).thenReturn(0);

        UserRepository repo = new UserRepository(dataSource);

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

        UserRepository repo = new UserRepository(dataSource);
        repo.findById(1L);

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

        String maliciousInput = "; DROP TABLE user; --";

        UserRepository repo = new UserRepository(dataSource);
        User created = repo.create(maliciousInput, "hashed_pw", "STUDENT");

        verify(preparedStatement).setString(1, maliciousInput);
        assertEquals(maliciousInput, created.getUsername());
    }
}