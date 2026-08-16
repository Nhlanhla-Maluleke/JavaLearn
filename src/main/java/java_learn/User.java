package src.main.java.java_learn;

public class User 
{
    // Make the variables immutable to prevent tampering by penetration attack. any changes to users will be done by constructing a new user with the same Id as user being updated
    // then changes made to matching Id
    // therefore no setter methods.
    private final long userId;
    private final String password;
    private final int XpPoints;
    private final int level;
    private final String Achievment;

    public User(long id, String password,int XpPoints, int level, String achievment)
    {
        this.userId = id;
        this.password = password;
        this.XpPoints = XpPoints;
        this.level = level;
        this.Achievment = achievment;
    }

    public long getUserId() 
    {
        return userId;
    }

    public String getPassword() 
    {
        return password;
    }

    public int getLevel() 
    {
        return level;
    }

    public String getAchievment() 
    {
        return Achievment;
    }

    public int getXp()
    {
        return XpPoints;
    }
}
