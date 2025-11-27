-- 1. Update Appointments Table
ALTER TABLE Appointments 
MODIFY COLUMN Status ENUM('Scheduled', 'Completed', 'Cancelled', 'No-show', 'Rescheduled') DEFAULT 'Scheduled';

ALTER TABLE Appointments
ADD COLUMN Reschedule_Reason VARCHAR(255) DEFAULT NULL;

-- 2. Create Trigger
DROP TRIGGER IF EXISTS After_TimeOff_Insert;

DELIMITER //

CREATE TRIGGER After_TimeOff_Insert
AFTER INSERT ON Time_Off
FOR EACH ROW
BEGIN
    -- Update appointments that conflict with the new time off
    UPDATE Appointments
    SET 
        Status = 'Rescheduled',
        Reschedule_Reason = CONCAT('Auto-rescheduled due to Doctor Time Off: ', NEW.Reason)
    WHERE 
        -- Match the doctor
        Doctors_Doctor_ID = NEW.Doctors_Doctor_ID
        
        -- Match appointments that are currently scheduled
        AND Status = 'Scheduled'
        
        -- Check for time overlap
        -- Since we have Date and Time separate, we need to combine them for comparison
        AND (
            TIMESTAMP(Appointment_Date, Start_Time) >= NEW.Start_Datetime 
            AND TIMESTAMP(Appointment_Date, Start_Time) < NEW.End_Datetime
        );
END //

DELIMITER ;
