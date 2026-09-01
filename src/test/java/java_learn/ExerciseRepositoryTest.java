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
class ExcerciseRepositoryTest
{
    @Mock private DataSource dataSource;
    @Mock private Connection connection;
    @Mock private PreparedStatement preparedStatement;
    @Mock private ResultSet resultSet;

    private static final String SAMPLE_CONTENT =
        "{\"content\":{\"options\":[\"final\",\"const\"]},\"solution\":{\"correctIndex\":0}}";

    // ---------- CREATE ----------

    @Test
    void create_insertsValidExercise_andReturnsGeneratedId() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString(), eq(Statement.RETURN_GENERATED_KEYS)))
                .thenReturn(preparedStatement);
        when(preparedStatement.getGeneratedKeys()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(true);
        when(resultSet.getLong(1)).thenReturn(1L);

        ExcerciseRepository repo = new ExcerciseRepository(dataSource);
        Excercise created = repo.create(1L, "MULTIPLE_CHOICE", 2,
                "What keyword declares a constant?", SAMPLE_CONTENT);

        assertEquals(1L, created.getId());
        assertEquals("MULTIPLE_CHOICE", created.getType());
        assertEquals(2, created.getDifficulty());
        verify(preparedStatement).setLong(1, 1L);
        verify(preparedStatement).setString(2, "MULTIPLE_CHOICE");
        verify(preparedStatement).setInt(3, 2);
        verify(preparedStatement).setString(4, "What keyword declares a constant?");
        verify(preparedStatement).setString(5, SAMPLE_CONTENT);
    }

    @Test
    void create_rejectsBlankType_withoutTouchingTheDatabase()
    {
        ExcerciseRepository repo = new ExcerciseRepository(dataSource);

        assertThrows(IllegalArgumentException.class,
                () -> repo.create(1L, "", 1, "prompt", SAMPLE_CONTENT));
        verifyNoInteractions(dataSource);
    }

    @Test
    void create_rejectsBlankPrompt_withoutTouchingTheDatabase()
    {
        ExcerciseRepository repo = new ExcerciseRepository(dataSource);

        assertThrows(IllegalArgumentException.class,
                () -> repo.create(1L, "CODE", 1, "", SAMPLE_CONTENT));
        verifyNoInteractions(dataSource);
    }

    @Test
    void create_rejectsBlankContent_withoutTouchingTheDatabase()
    {
        ExcerciseRepository repo = new ExcerciseRepository(dataSource);

        assertThrows(IllegalArgumentException.class,
                () -> repo.create(1L, "CODE", 1, "prompt", ""));
        verifyNoInteractions(dataSource);
    }

    @Test
    void create_rejectsNegativeDifficulty_withoutTouchingTheDatabase()
    {
        ExcerciseRepository repo = new ExcerciseRepository(dataSource);

        assertThrows(IllegalArgumentException.class,
                () -> repo.create(1L, "CODE", -1, "prompt", SAMPLE_CONTENT));
        verifyNoInteractions(dataSource);
    }

    @Test
    void create_rejectsNonexistentLesson() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString(), eq(Statement.RETURN_GENERATED_KEYS)))
                .thenReturn(preparedStatement);
        when(preparedStatement.executeUpdate())
                .thenThrow(new SQLIntegrityConstraintViolationException("Cannot add or update a child row"));

        ExcerciseRepository repo = new ExcerciseRepository(dataSource);

        assertThrows(IllegalArgumentException.class,
                () -> repo.create(999L, "CODE", 1, "prompt", SAMPLE_CONTENT));
    }

    // ---------- READ ----------

    @Test
    void findById_returnsCorrectObject_withAllFieldsMapped() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeQuery()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(true);
        when(resultSet.getLong("id")).thenReturn(3L);
        when(resultSet.getLong("lesson_id")).thenReturn(1L);
        when(resultSet.getString("type")).thenReturn("FILL_IN_BLANK");
        when(resultSet.getInt("difficulty")).thenReturn(3);
        when(resultSet.getString("prompt")).thenReturn("Fill in the blank");
        when(resultSet.getString("content")).thenReturn(SAMPLE_CONTENT);

        ExcerciseRepository repo = new ExcerciseRepository(dataSource);
        Optional<Excercise> result = repo.findById(3L);

        assertTrue(result.isPresent());
        Excercise exercise = result.get();
        assertEquals(3L, exercise.getId());
        assertEquals(1L, exercise.getLessonId());
        assertEquals("FILL_IN_BLANK", exercise.getType());
        assertEquals(3, exercise.getDifficulty());
        assertEquals("Fill in the blank", exercise.getPrompt());
        assertEquals(SAMPLE_CONTENT, exercise.getContent());
        verify(preparedStatement).setLong(1, 3L);
    }

    @Test
    void findById_returnsEmpty_whenExerciseDoesNotExist() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeQuery()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(false);

        ExcerciseRepository repo = new ExcerciseRepository(dataSource);
        Optional<Excercise> result = repo.findById(999L);

        assertTrue(result.isEmpty());
    }

    @Test
    void findByLessonId_returnsMultipleExercises_inOrder() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeQuery()).thenReturn(resultSet);

        when(resultSet.next()).thenReturn(true, true, false);
        when(resultSet.getLong("id")).thenReturn(1L, 2L);
        when(resultSet.getLong("lesson_id")).thenReturn(5L, 5L);
        when(resultSet.getString("type")).thenReturn("MULTIPLE_CHOICE", "CODE");
        when(resultSet.getInt("difficulty")).thenReturn(1, 2);
        when(resultSet.getString("prompt")).thenReturn("Q1", "Q2");
        when(resultSet.getString("content")).thenReturn(SAMPLE_CONTENT, SAMPLE_CONTENT);

        ExcerciseRepository repo = new ExcerciseRepository(dataSource);
        List<Excercise> result = repo.findByLessonId(5L);

        assertEquals(2, result.size());
        assertEquals("Q1", result.get(0).getPrompt());
        assertEquals("Q2", result.get(1).getPrompt());
    }

    @Test
    void findByLessonId_returnsEmptyList_whenLessonHasNoExercises() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeQuery()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(false);

        ExcerciseRepository repo = new ExcerciseRepository(dataSource);
        List<Excercise> result = repo.findByLessonId(999L);

        assertTrue(result.isEmpty());
    }

    @Test
    void findHintForExcercise_returnsHint_whenOneExists() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeQuery()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(true);
        when(resultSet.getLong("id")).thenReturn(1L);
        when(resultSet.getLong("exercise_id")).thenReturn(3L);
        when(resultSet.getString("text")).thenReturn("Remember: constants use 'final'");

        ExcerciseRepository repo = new ExcerciseRepository(dataSource);
        Optional<Hint> result = repo.findHintForExcercise(3L);

        assertTrue(result.isPresent());
        assertEquals("Remember: constants use 'final'", result.get().getText());
    }

    @Test
    void findHintForExcercise_returnsEmpty_whenExerciseHasNoHint() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeQuery()).thenReturn(resultSet);
        when(resultSet.next()).thenReturn(false);

        ExcerciseRepository repo = new ExcerciseRepository(dataSource);
        Optional<Hint> result = repo.findHintForExcercise(999L);

        assertTrue(result.isEmpty());
    }

    // ---------- UPDATE ----------

    @Test
    void update_updatesExistingExercise() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeUpdate()).thenReturn(1);

        ExcerciseRepository repo = new ExcerciseRepository(dataSource);
        assertDoesNotThrow(() -> repo.update(3L, 4, "New prompt", SAMPLE_CONTENT));

        verify(preparedStatement).setLong(4, 3L);
        verify(preparedStatement).setInt(1, 4);
        verify(preparedStatement).setString(2, "New prompt");
    }

    @Test
    void update_throwsWhenExerciseDoesNotExist() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeUpdate()).thenReturn(0);

        ExcerciseRepository repo = new ExcerciseRepository(dataSource);

        assertThrows(NoSuchElementException.class,
                () -> repo.update(999L, 1, "x", SAMPLE_CONTENT));
    }

    // ---------- DELETE ----------

    @Test
    void deleteById_deletesExistingExercise() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeUpdate()).thenReturn(1);

        ExcerciseRepository repo = new ExcerciseRepository(dataSource);
        assertDoesNotThrow(() -> repo.deleteById(4L));

        verify(preparedStatement).setLong(1, 4L);
    }

    @Test
    void deleteById_throwsWhenExerciseDoesNotExist() throws SQLException
    {
        when(dataSource.getConnection()).thenReturn(connection);
        when(connection.prepareStatement(anyString())).thenReturn(preparedStatement);
        when(preparedStatement.executeUpdate()).thenReturn(0);

        ExcerciseRepository repo = new ExcerciseRepository(dataSource);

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

        ExcerciseRepository repo = new ExcerciseRepository(dataSource);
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

        String maliciousInput = "'; DROP TABLE exercise; --";

        ExcerciseRepository repo = new ExcerciseRepository(dataSource);
        Excercise created = repo.create(1L, "CODE", 1, maliciousInput, SAMPLE_CONTENT);

        verify(preparedStatement).setString(4, maliciousInput);
        assertEquals(maliciousInput, created.getPrompt());
    }
}