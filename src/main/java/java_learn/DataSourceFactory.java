package java_learn;

import com.zaxxer.hikari.HikariConfig;
import com.zaxxer.hikari.HikariDataSource;
import javax.sql.DataSource;
import java.sql.*;


// This is the Factory design pattern to reduce the complexity of establishing a new connection for queries. 


public class DataSourceFactory 
{
    // There will only ever be one of these when the program runs.
    private static DataSource dataSource;
    
    // call this method when app starts, store the resultant object to allow the DOA to establish connection with the DB.
    public static DataSource get()
    {
        if (dataSource == null) 
        {
            dataSource = build();    
        }
        return dataSource;

    }

    private static DataSource build()
    {
        HikariConfig config = new HikariConfig();

        // Tells the driver: what server, what port, what database name. Devine, you will change this to whatever server you want to use.
        config.setJdbcUrl("jdbc:mysql://localhost:3306/java_learn?useSSL=false&serverTimezone=UTC");
        config.setUsername("root");
        config.setPassword("Davidb12345@mmno");
        config.setMaximumPoolSize(5); // max number of connections opened at once test speed when app is more complete

        return new HikariDataSource(config);

    }
}
