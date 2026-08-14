package src.main.java.java_learn;
import java.sql.*;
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

    public Optional<User> findById(long id)
    {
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


            } catch (Exception e) 
            {
                // TODO: handle exception
            }

        } catch (SQLException e) 
        {
            // TODO: handle exception
        }
    }

}