package src.main.java.java_learn;
// This class serves the purpose to show Devine how the to Use the DataSorce Factory and how he should design/alter his DAO 
import java.util.Optional;
import javax.sql.DataSource;

public class MainDemo 
{
    public static void main(String[] args) 
    {
        DataSource dataSource = DataSourceFactory.get();
        UserRepository userRepository = new UserRepository(dataSource);
        
        // Optionals automatically catch errors if search result returns null
        Optional<User> potentialUser = userRepository.findById(0);

        if (potentialUser.isPresent()) 
        {
            User user = potentialUser.get();
            System.out.println("Found: " + user.getUserId());

        }
        else
        {
            System.err.println("No user with that ID found");
        }
    }    
}
