package src.main.java.java_learn;

// AI-assisted declaration: Constructor and getter methods in this class were generated with GitHub Copilot by Matimba Chauke.
public class Achievement 
{
    private final int achievementId;
    private final String title;
    private final String description;
    private final String dateEarned;

    public Achievement(int achievementId, String title, String description, String dateEarned)
    {
        this.achievementId = achievementId;
        this.title = title;
        this.description = description;
        this.dateEarned = dateEarned;
    }

    public int getAchievementId() 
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

    public String getDateEarned() 
    {
        return dateEarned;
    }
}
