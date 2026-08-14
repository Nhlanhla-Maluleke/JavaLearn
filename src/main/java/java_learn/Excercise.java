package src.main.java.java_learn;

// AI-assisted declaration: Constructor and getter methods in this class were generated with GitHub Copilot by Matimba Chauke.
public class Excercise 
{
    private final long excerciseId;
    private final int lessonId;
    private final String type;
    private final int difficulty;
    private final String content;
    private final int hintId;

    public Excercise(long excerciseId, int lessonId, String type, int difficulty, String content, int hintId)
    {
        this.excerciseId = excerciseId;
        this.lessonId = lessonId;
        this.type = type;
        this.difficulty = difficulty;
        this.content = content;
        this.hintId = hintId;
    }

    public long getExcerciseId() 
    {
        return excerciseId;
    }

    public int getLessonId() 
    {
        return lessonId;
    }

    public String getType() 
    {
        return type;
    }

    public int getDifficulty() 
    {
        return difficulty;
    }

    public String getContent() 
    {
        return content;
    }

    public int getHintId() 
    {
        return hintId;
    }
}
