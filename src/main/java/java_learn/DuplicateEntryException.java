package java_learn;

import java.sql.SQLIntegrityConstraintViolationException;

public class DuplicateEntryException extends SQLIntegrityConstraintViolationException
{
    public DuplicateEntryException(String message)
    {
        super(message);
    }

    public DuplicateEntryException(String message, Throwable cause)
    {
        super(message, cause);
    }    
}
