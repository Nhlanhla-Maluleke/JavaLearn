package java_learn;

import java.sql.*;
import java.util.NoSuchElementException;
import java.util.Optional;
import javax.sql.DataSource;

// to do list.
// 1) import
// 2) load and reg drivers
// 3) create statement
// 4) execute query
//  5) process result

public class UserRepository
{
    private final DataSource dataSource;

    public UserRepository(DataSource dataSource)
    {
        this.dataSource = dataSource;
    }

    private User mapRow(ResultSet rs) throws SQLException
    {
        return new User(
            rs.getLong("id"),
            rs.getString("password_hash"),
            rs.getString("Achievement"),
            rs.getString("username"),
            rs.getInt("xp_points"),
            rs.getInt("level")
        );
    }

    public Optional<User> findById(long id)
    {
        String sql = "SELECT id, username, password_hash, Achievement, xp_points, level FROM user WHERE id = ?";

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
            throw new RuntimeException("Failed to find user " + id, e);
        }
    }

    public User create(String passwordHash, String Achievement, String username) throws DuplicateEntryException
    {
        if (username == null || username.isBlank())
        {
            throw new IllegalArgumentException("Username cannot be empty");
        }
        if (passwordHash == null || passwordHash.isBlank())
        {
            throw new IllegalArgumentException("Password hash cannot be empty");
        }

        // New users always start at 0 XP, level 1 — not caller-supplied,
        // so there's no way to create a user with fabricated progress
        String sql = "INSERT INTO user (username, password_hash, Achievement, xp_points, level) VALUES (?, ?, ?, 0, 1)";

        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS))
        {
            ps.setString(1, username);
            ps.setString(2, passwordHash);
            ps.setString(3, Achievement);
            ps.executeUpdate();

            try (ResultSet keys = ps.getGeneratedKeys())
            {
                if (keys.next())
                {
                    return new User(keys.getLong(1), passwordHash, Achievement, username, 0, 1);
                }
                throw new RuntimeException("No ID returned when creating user");
            }
        }
        catch (SQLIntegrityConstraintViolationException e)
        {
            throw new DuplicateEntryException("Username already exists: " + username, e);
        }
        catch (SQLException e)
        {
            throw new RuntimeException("Failed to create user", e);
        }
    }

    public void updateXpAndLevel(long id, int xpPoints, int level)
    {
        String sql = "UPDATE user SET xp_points = ?, level = ? WHERE id = ?";

        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql))
        {
            ps.setInt(1, xpPoints);
            ps.setInt(2, level);
            ps.setLong(3, id);

            int rowsAffected = ps.executeUpdate();
            if (rowsAffected == 0)
            {
                throw new NoSuchElementException("No user found with id " + id);
            }
        }
        catch (SQLException e)
        {
            throw new RuntimeException("Failed to update user " + id, e);
        }
    }

    public void deleteById(long id)
    {
        String sql = "DELETE FROM user WHERE id = ?";

        try (Connection conn = dataSource.getConnection();
             PreparedStatement ps = conn.prepareStatement(sql))
        {
            ps.setLong(1, id);
            int rowsAffected = ps.executeUpdate();
            if (rowsAffected == 0)
            {
                throw new NoSuchElementException("No user found with id " + id);
            }
        }
        catch (SQLException e)
        {
            throw new RuntimeException("Failed to delete user " + id, e);
        }
    }
}