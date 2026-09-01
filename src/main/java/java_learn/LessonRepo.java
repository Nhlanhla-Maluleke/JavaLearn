package java_learn;

import java.sql.*;
import java.util.NoSuchElementException;
import java.util.Optional;
import javax.sql.DataSource;


public class LessonRepo 
{
    private final DataSource dataSource;

    public LessonRepo(DataSource dataSource)
    {
        this.dataSource = dataSource;
    }

    public Optional<Lessons> findById(long id)
    {
        
        String seachQ = "SELECT * FROM lessons WHERE id = ?";

        try (Connection conn = dataSource.getConnection(); PreparedStatement pStatement = conn.prepareStatement(seachQ))
        {
        
            pStatement.setLong(1, id);

            try (ResultSet rSet = pStatement.executeQuery()) 
            {
                
                if (rSet.next()) 
                {
                    Lessons lesson = new Lessons(rSet.getLong("lessonId"), rSet.getString("objective"), rSet.getString("title"), rSet.getInt("Order"), rSet.getString("material"));
                
                    return Optional.of(lesson);    
                }
                return Optional.empty();


            } 

        } catch (SQLException e) 
        {
            throw new RuntimeException("User not found " , e);
        }

    }

        public Optional<Lessons> create(String objective, String title, int Order, String material)
        {
            if (title == null || Order != 0) 
            {
                throw new IllegalArgumentException("User must have a password and start with no points.");    
            }

            String addAchievement = " INSERT INTO lessons (userID) VALUES (?,?,?,?)";

            try (Connection conn = dataSource.getConnection(); PreparedStatement newUserStatement = conn.prepareStatement(addAchievement, Statement.RETURN_GENERATED_KEYS))
            {
                
                newUserStatement.setString(1, title);
                newUserStatement.setInt(2, Order);
                newUserStatement.setString(3, objective);
                newUserStatement.setString(4, material);
                newUserStatement.executeUpdate();

                try (ResultSet keys = newUserStatement.getGeneratedKeys())
                {
                    if (keys.next()) 
                    {
                        return Optional.of(new Lessons(keys.getLong(1), objective, title, Order, material));   
                    }
                    return Optional.empty();
                }

            } catch (SQLException e) 
            {
                throw new RuntimeException("Failed to create new lesson.");
            }
        }

        public void update(Lessons object)
        {
            if (object.getTitle().contains(";") || object.getObjective().contains(";") ) 
            {
                throw new IllegalArgumentException("Cannot perform update with info supplied");    
            }
            String change = "UPDATE lessons SET Title = ?, Objective= ?, Order = ?, Material = ?";
            
            try (Connection conn = dataSource.getConnection(); PreparedStatement updateUserStatement = conn.prepareStatement(change))
            {
            
                //updateUserStatement.setLong(1, object.getAchievementId());
                updateUserStatement.setString(1, object.getTitle());
                updateUserStatement.setString(2, object.getObjective());
                updateUserStatement.setInt(3, object.getOrder());
                updateUserStatement.setString(4, object.getMaterial());
                updateUserStatement.executeUpdate();

            } catch (SQLException e) 
            {
                throw new RuntimeException("Could not find lesson to update");
            }
        }

        public void deleteById(long id)
        {
            String sql = "DELETE FROM lessons WHERE id = ?";

            try (Connection conn = dataSource.getConnection();
                PreparedStatement deleteStatement = conn.prepareStatement(sql))
            {
                deleteStatement.setLong(1, id);
                int rowsAffected = deleteStatement.executeUpdate();
                if (rowsAffected == 0)
                {
                    throw new NoSuchElementException("No lessons found with id " + id);
                }
            }
            catch (SQLException e)
            {
                throw new RuntimeException("Failed to delete users " + id, e);
            }

        }
    
}
