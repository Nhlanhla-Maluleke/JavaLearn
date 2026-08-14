package src.main.java.java_learn;

// AI-assisted declaration: Constructor and getter methods in this class were generated with GitHub Copilot by Matimba Chauke.
public class Lessons 
{
    private final int lessonId;
    private final String objective;
    private final String title;
    private final int Order;
    private final String material;

    public Lessons(int lessonId, String objective, String title, int Order, String material)
    {
        this.lessonId = lessonId;
        this.objective = objective;
        this.title = title;
        this.Order = Order;
        this.material = material;
    }

    public int getLessonId() 
    {
        return lessonId;
    }

    public String getObjective() 
    {
        return objective;
    }

    public String getTitle() 
    {
        return title;
    }

    public int getOrder() 
    {
        return Order;
    }

    public String getMaterial() 
    {
        return material;
    }
}
