package java_learn;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;
import javax.sql.DataSource;

public class ExcerciseRepository
{
    private final DataSource dataSource;

    public ExcerciseRepository(DataSource dataSource)
    {
        this.dataSource = dataSource;
    }

    private Excercise mapRow(ResultSet rs) throws SQLException
    {
        return new Excercise(
            rs.getLong("id"),
            rs.getLong("lesson_id"),
            rs.getString("type"),
            rs.getInt("difficulty"),
            rs.getString("prompt"),
            rs.getString("content")
        );
    }

    public Optional<Excercise> findById(long id)
    {
        String sql = "SELECT id, lesson_id, type, difficulty, prompt, content FROM exercise WHERE id = ?";

        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql))
        {
            ps.setLong(1, id);

            try (ResultSet rs = ps.executeQuery())
            {
                if (rs.next())
                {
                    return Optional.of(mapRow(rs));
                }
                return Optional.empty();
            }
        }
        catch (SQLException e)
        {
            throw new RuntimeException("Failed to find exercise " + id, e);
        }
    }

    // Ordered by id since there's no sort_order column — reflects insertion order,
    // not necessarily intended display order. Revisit if you need explicit ordering later.
    public List<Excercise> findByLessonId(long lessonId)
    {
        String sql = "SELECT id, lesson_id, type, difficulty, prompt, content FROM exercise " +
                     "WHERE lesson_id = ? ORDER BY id";

        List<Excercise> exercises = new ArrayList<>();

        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql))
        {
            ps.setLong(1, lessonId);

            try (ResultSet rs = ps.executeQuery())
            {
                while (rs.next())
                {
                    exercises.add(mapRow(rs));
                }
            }
            return exercises;
        }
        catch (SQLException e)
        {
            throw new RuntimeException("Failed to find exercises for lesson " + lessonId, e);
        }
    }

    // hint.exercise_id is the foreign key — the relationship points FROM hint TO
    // exercise, so we look it up here rather than storing a hint id on Excercise
    public Optional<Hint> findHintForExcercise(long exerciseId)
    {
        String sql = "SELECT id, exercise_id, text FROM hint WHERE exercise_id = ?";

        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql))
        {
            ps.setLong(1, exerciseId);

            try (ResultSet rs = ps.executeQuery())
            {
                if (rs.next())
                {
                    return Optional.of(new Hint(
                        rs.getLong("id"),
                        rs.getLong("exercise_id"),
                        rs.getString("text")
                    ));
                }
                return Optional.empty();
            }
        }
        catch (SQLException e)
        {
            throw new RuntimeException("Failed to find hint for exercise " + exerciseId, e);
        }
    }

    public Excercise create(long lessonId, String type, int difficulty, String prompt, String contentJson)
    {
        if (type == null || type.isBlank())
        {
            throw new IllegalArgumentException("Exercise type cannot be empty");
        }
        if (prompt == null || prompt.isBlank())
        {
            throw new IllegalArgumentException("Exercise prompt cannot be empty");
        }
        if (contentJson == null || contentJson.isBlank())
        {
            throw new IllegalArgumentException("Exercise content cannot be empty");
        }
        if (difficulty < 0)
        {
            throw new IllegalArgumentException("Difficulty cannot be negative");
        }

        String sql = "INSERT INTO exercise (lesson_id, type, difficulty, prompt, content) VALUES (?, ?, ?, ?, ?)";

        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS))
        {
            ps.setLong(1, lessonId);
            ps.setString(2, type);
            ps.setInt(3, difficulty);
            ps.setString(4, prompt);
            ps.setString(5, contentJson);
            ps.executeUpdate();

            try (ResultSet keys = ps.getGeneratedKeys())
            {
                if (keys.next())
                {
                    return new Excercise(keys.getLong(1), lessonId, type, difficulty, prompt, contentJson);
                }
                throw new RuntimeException("No ID returned when creating exercise");
            }
        }
        catch (SQLIntegrityConstraintViolationException e)
        {
            // Thrown if lessonId doesn't exist — violates FOREIGN KEY (lesson_id)
            throw new IllegalArgumentException("Lesson " + lessonId + " does not exist", e);
        }
        catch (SQLException e)
        {
            throw new RuntimeException("Failed to create exercise", e);
        }
    }

    public void update(long id, int difficulty, String prompt, String contentJson)
    {
        String sql = "UPDATE exercise SET difficulty = ?, prompt = ?, content = ? WHERE id = ?";

        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql))
        {
            ps.setInt(1, difficulty);
            ps.setString(2, prompt);
            ps.setString(3, contentJson);
            ps.setLong(4, id);

            int rowsAffected = ps.executeUpdate();
            if (rowsAffected == 0)
            {
                throw new NoSuchElementException("No exercise found with id " + id);
            }
        }
        catch (SQLException e)
        {
            throw new RuntimeException("Failed to update exercise " + id, e);
        }
    }

    public void deleteById(long id)
    {
        String sql = "DELETE FROM exercise WHERE id = ?";

        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql))
        {
            ps.setLong(1, id);
            int rowsAffected = ps.executeUpdate();
            if (rowsAffected == 0)
            {
                throw new NoSuchElementException("No exercise found with id " + id);
            }
        }
        catch (SQLException e)
        {
            throw new RuntimeException("Failed to delete exercise " + id, e);
        }
    }
}