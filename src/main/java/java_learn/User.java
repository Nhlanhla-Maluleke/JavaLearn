package java_learn;

public class User 
{
    // Make the variables immutable to prevent tampering by penetration attack. any changes to users will be done by constructing a new user with the same Id as user being updated
    // then changes made to matching Id
    // therefore no setter methods.
    private final long userId;
    private final String password;
    private final String Achievment;
    private final String userName;
    private final int XpPoints;
    private final int level;
    

    public User(long id, String password, String achievment, String username, int XpPoints, int level)
    {
        this.userId = id;
        this.password = password;
        this.XpPoints = XpPoints;
        this.level = level;
        this.Achievment = achievment;
        this.userName = username;
    }

    public long getUserId() 
    {
        return this.userId;
    }

    public String getPassword() 
    {
        return this.password;
    }

    public int getLevel() 
    {
        return this.level;
    }

    public String getAchievment() 
    {
        return this.Achievment;
    }

    public int getXp()
    {
        return this.XpPoints;
    }

    public String getUsername()
    {
        return this.userName;
    }
}
