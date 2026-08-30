package java_learn;

// AI-assisted declaration: Constructor and getter methods in this class were generated with GitHub Copilot by Matimba Chauke.
public class Achievement 
{
    private final long achievementId;
    private final String title;
    private final String description;

    public Achievement(long achievementId, String title, String description)
    {
        this.achievementId = achievementId;
        this.title = title;
        this.description = description;
    }

    public long getAchievementId() 
    {
        return achievementId;
    }

    public String getTitle() 
    {
        return title;
    }

    public String getDescription() 
    {
        return description;
    }

    
}
