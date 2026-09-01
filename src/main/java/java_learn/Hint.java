package java_learn;
// AI-assisted declaration: Constructor and getter methods in this class were generated with GitHub Copilot by Matimba Chauke.
public class Hint 
{
    private final long hintId;
    private final long ExcerciseId;
    private final String hintText;

    public Hint(long hintId, long ExcerciseId, String hintText)
    {
        this.hintId = hintId;
        this.ExcerciseId = ExcerciseId;
        this.hintText = hintText;
    }

    public long getHintId() 
    {
        return hintId;
    }

    public long getExcerciseId() 
    {
        return ExcerciseId;
    }

    public String getText() 
    {
        return hintText;
    }
}
