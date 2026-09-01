package java_learn;

// AI-assisted declaration: Constructor and getter methods in this class were generated with GitHub Copilot by Matimba Chauke.
public class Excercise
{
    private final long id;
    private final long lessonId;
    private final String type;
    private final int difficulty;
    private final String prompt;
    private final String content; // raw JSON string — holds BOTH content and solution, e.g. {"content":{...},"solution":{...}}

    public Excercise(long id, long lessonId, String type, int difficulty, String prompt, String content)
    {
        this.id = id;
        this.lessonId = lessonId;
        this.type = type;
        this.difficulty = difficulty;
        this.prompt = prompt;
        this.content = content;
    }

    public long getId() 
    { 
        return id; 
    }
    
    public long getLessonId() 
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

    public String getPrompt() 
    { 
        return prompt; 
    }

    public String getContent() 
    { 
        return content; 
    }
}