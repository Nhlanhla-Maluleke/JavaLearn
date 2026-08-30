
import java.sql.*;
import java.util.Optional;
import javax.sql.DataSource;

import java_learn.User;

public class ExerciseRepo 
{
    private final DataSource dataSource;

    public ExerciseRepo(DataSource dataSource)
    {
        this.dataSource = dataSource;
    }

    public Optional<User> findById(long id)
    {
        // Change Query
        String seachQ = "SELECT * FROM user WHERE id = ?";

        try (Connection conn = dataSource.getConnection(); PreparedStatement pStatement = conn.prepareStatement(seachQ))
        {
        
            pStatement.setLong(1, id);

            try (ResultSet rSet = pStatement.executeQuery()) 
            {
                
                if (rSet.next()) 
                {
                    User user = new User(rSet.getLong("UserId"), rSet.getString("Password"), rSet.getInt("XP"), rSet.getInt("Level"), rSet.getString("Achievments"));
                
                    return Optional.of(user);    
                }
                return Optional.empty();


            } 

        } catch (SQLException e) 
        {
            throw new RuntimeException("User not found " , e);
        }
    }
}
