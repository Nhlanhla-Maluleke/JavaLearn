package src.main.java.java_learn;

// AI-assisted declaration: Constructor and getter methods in this class were generated with GitHub Copilot by Matimba Chauke.
public class Hint 
{
    private final int hintId;
    private final String mistakePattern;
    private final String hintText;

    public Hint(int hintId, String mistakePattern, String hintText)
    {
        this.hintId = hintId;
        this.mistakePattern = mistakePattern;
        this.hintText = hintText;
    }

    public int getHintId() 
    {
        return hintId;
    }

    public String getMistakePattern() 
    {
        return mistakePattern;
    }

    public String getHintText() 
    {
        return hintText;
    }
}
