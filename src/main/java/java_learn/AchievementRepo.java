package java_learn;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;
import javax.sql.DataSource;

public class AchievementRepo 
{

    private final DataSource dataSource;

    public AchievementRepo(DataSource dataSource)
    {
        this.dataSource = dataSource;
    }

    private Achievement mapRow(ResultSet set4) throws SQLException
        {
            return new Achievement(set4.getLong("achievement_id"), set4.getString("title"), set4.getString("description"));
        }

    public Optional<Achievement> findById(long id)
    {
        String sql = "SELECT id, name, description FROM achievements WHERE  id = ?";

        try (Connection connect = dataSource.getConnection(); PreparedStatement statement = connect.prepareStatement(sql)) 
        {
            statement.setLong(1, id);

            try(ResultSet set = statement.executeQuery())
            {
                if (set.next()) 
                {
                    return Optional.of(mapRow(set));    
                }
                return Optional.empty();

            }
        } catch (SQLException e) 
        {
            throw new RuntimeException("Achievement not found", e);
        }

        
  

    }
    
// A user has multiple achievements, find the achievements related to this user and return them in a list
        public List<Achievement> findByUserId(long userId)
        {
            String query = """
                            SELECT a.id, a.name, a.description 
                            FROM achievements a
                            JOIN user_achievements ua on a.id - ua.achievement_id
                            WHERE ua.user_id = ?
                            """;
            
            List<Achievement> result = new ArrayList<>();

            try (Connection connect2 = dataSource.getConnection(); PreparedStatement statement2 = connect2.prepareStatement(query))
            {
                statement2.setLong(1, userId);

                try(ResultSet set2 = statement2.executeQuery())
                {
                    while (set2.next()) 
                    {
                        result.add(mapRow(set2));    
                    }
                }
                // Only return when we have full list of achievements.
                return result;

            } catch (SQLException e) 
            {
                throw new RuntimeException("Failed to find users achievements", e);
            }
        
        }

        // Record that a user earned an achievement - inserts to junction table
        public void grantToUser(long userId, long achievement)
        {
            String  queryInsert = "INSERT INTO user_achievements (user_id, achievement_id) VALUES(?, ?)";

            try (Connection connect3 = dataSource.getConnection(); PreparedStatement statementIns = connect3.prepareStatement(queryInsert)) 
            {
                statementIns.setLong(1, userId);
                statementIns.setLong(2, achievement);
                statementIns.executeUpdate();

            } catch (SQLException e) 
            {
                throw new RuntimeException("Failed to assign achievement", e);
            }
        }

         public void deleteById(long id)
        {
            String sql = "DELETE FROM achievement WHERE id = ?";

            try (Connection conn = dataSource.getConnection();
                PreparedStatement ps = conn.prepareStatement(sql))
            {
                ps.setLong(1, id);
                int rowsAffected = ps.executeUpdate();
                if (rowsAffected == 0)
                {
                    throw new NoSuchElementException("No achievement found with id " + id);
                }
            }
            catch (SQLException e)
            {
                throw new RuntimeException("Failed to delete achievement " + id, e);
            }

        }

        public Achievement create(String title, String description)
        {
            if (title == null || description == null) 
            {
                throw new IllegalArgumentException("Achievement must have a title and description.");    
            }

            String addAchievement = " INSERT INTO achievements (achievementId) VALUES (?,?)";

            try (Connection conn = dataSource.getConnection(); PreparedStatement newAchievement = conn.prepareStatement(addAchievement, Statement.RETURN_GENERATED_KEYS))
            {
                
                newAchievement.setString(1, title);
                newAchievement.setString(2, description);
                newAchievement.executeUpdate();

                try (ResultSet keys = newAchievement.getGeneratedKeys())
                {
                    if (keys.next()) 
                    {
                        return new Achievement(keys.getLong(1), title, description);   
                    }
                }

            } catch (SQLException e) 
            {
                throw new RuntimeException("Failed to create new Achievement.");
            }
        }

        public void update(Achievement object)
        {
            if (object.getTitle().contains(";") || object.getDescription().contains(";") ) 
            {
                throw new IllegalArgumentException("Cannot perform update with info supplied");    
            }
            String change = "UPDATE achievments SET Title = ?, Description = ?";
            
            try (Connection conn = dataSource.getConnection(); PreparedStatement updateAchievement = conn.prepareStatement(change))
            {
            
                //updateAchievement.setLong(1, object.getAchievementId());
                updateAchievement.setString(1, object.getTitle());
                updateAchievement.setString(2, object.getDescription());
                updateAchievement.executeUpdate();

            } catch (SQLException e) 
            {
                throw new RuntimeException("Could not find achievement to update");
            }
        }

}