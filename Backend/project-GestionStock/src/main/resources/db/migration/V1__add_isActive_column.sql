-- Migration script to add isActive column and set default values
-- This script should be run after the application has created the isActive column
-- or can be run manually if needed

-- Update existing clients to be active
UPDATE clients SET is_active = true WHERE is_active IS NULL;

-- Update existing suppliers to be active
UPDATE suppliers SET is_active = true WHERE is_active IS NULL;

-- Verify the changes
SELECT COUNT(*) as total_clients, 
       SUM(CASE WHEN is_active = true THEN 1 ELSE 0 END) as active_clients,
       SUM(CASE WHEN is_active = false THEN 1 ELSE 0 END) as inactive_clients
FROM clients;

SELECT COUNT(*) as total_suppliers, 
       SUM(CASE WHEN is_active = true THEN 1 ELSE 0 END) as active_suppliers,
       SUM(CASE WHEN is_active = false THEN 1 ELSE 0 END) as inactive_suppliers
FROM suppliers;
