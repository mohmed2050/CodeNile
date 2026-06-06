const mockDB = {
  students: [
    { id: 101, name: "Ahmed Salem", email: "ahmed@codeneel.com", level: 3, xp: 1250, streak: 5 },
    { id: 102, name: "Fatima Al-Zahra", email: "fatima@codeneel.com", level: 5, xp: 2450, streak: 12 },
    { id: 103, name: "Omar Khalid", email: "omar@codeneel.com", level: 2, xp: 850, streak: 3 },
    { id: 104, name: "Layla Hassan", email: "layla@codeneel.com", level: 4, xp: 1950, streak: 8 }
  ],
  courses: [
    { id: "fe", name: "Frontend Development", duration: "12 Weeks", lessons: 15, xp_reward: 1200 },
    { id: "be", name: "Backend Development", duration: "10 Weeks", lessons: 12, xp_reward: 1400 },
    { id: "py", name: "Python Programming", duration: "8 Weeks", lessons: 10, xp_reward: 1000 },
    { id: "cpp", name: "C++ Foundations", duration: "10 Weeks", lessons: 14, xp_reward: 1300 }
  ],
  achievements: [
    { student_id: 101, badge: "First Steps", date: "2026-06-01" },
    { student_id: 101, badge: "Day Streak 5+", date: "2026-06-05" },
    { student_id: 102, badge: "Code Guru", date: "2026-05-20" },
    { student_id: 104, badge: "Algorithm Solver", date: "2026-06-03" }
  ]
};

export const executeSQLQuery = (query) => {
  const q = query.trim().replace(/\s+/g, " ").toLowerCase();
  
  if (!q.startsWith("select") && !q.startsWith("insert") && !q.startsWith("update") && !q.startsWith("delete")) {
    return {
      success: false,
      error: "SQL Syntax Error: Query must start with SELECT, INSERT, UPDATE, or DELETE."
    };
  }

  try {
    // 1. SELECT query
    if (q.startsWith("select")) {
      const selectMatch = query.match(/select\s+(.+?)\s+from\s+(\w+)(?:\s+where\s+(.+?))?(?:\s+order\s+by\s+(.+?))?$/i);
      
      if (!selectMatch) {
        return {
          success: false,
          error: "SQL Syntax Error: Invalid SELECT query format. Use: SELECT columns FROM table [WHERE conditions] [ORDER BY column]"
        };
      }

      const columnsStr = selectMatch[1].trim();
      const tableName = selectMatch[2].trim().toLowerCase();
      const whereCond = selectMatch[3] ? selectMatch[3].trim() : null;
      const orderByCond = selectMatch[4] ? selectMatch[4].trim() : null;

      if (!mockDB[tableName]) {
        return {
          success: false,
          error: `Table Error: Table "${tableName}" does not exist. Available tables: students, courses, achievements.`
        };
      }

      let rows = [...mockDB[tableName]];

      // Filter: WHERE (simplified)
      if (whereCond) {
        const eqMatch = whereCond.match(/(\w+)\s*(=|>|<|>=|<=)\s*(.+)/);
        if (eqMatch) {
          const colName = eqMatch[1].trim();
          const operator = eqMatch[2].trim();
          let rawVal = eqMatch[3].trim().replace(/['"]/g, "");
          const numVal = parseFloat(rawVal);
          const isNum = !isNaN(numVal);

          rows = rows.filter(row => {
            const rowVal = row[colName];
            if (rowVal === undefined) return false;

            const val1 = isNum ? Number(rowVal) : String(rowVal).toLowerCase();
            const val2 = isNum ? numVal : rawVal.toLowerCase();

            if (operator === "=") return val1 == val2;
            if (operator === ">") return val1 > val2;
            if (operator === "<") return val1 < val2;
            if (operator === ">=") return val1 >= val2;
            if (operator === "<=") return val1 <= val2;
            return false;
          });
        }
      }

      // Order By
      if (orderByCond) {
        const parts = orderByCond.split(" ");
        const col = parts[0];
        const dir = parts[1] && parts[1].toLowerCase() === "desc" ? -1 : 1;
        
        rows.sort((a, b) => {
          if (a[col] < b[col]) return -1 * dir;
          if (a[col] > b[col]) return 1 * dir;
          return 0;
        });
      }

      // Project Columns
      let columns = [];
      if (columnsStr === "*") {
        if (rows.length > 0) {
          columns = Object.keys(rows[0]);
        } else {
          // Empty table keys
          columns = tableName === "students" 
            ? ["id", "name", "email", "level", "xp", "streak"] 
            : tableName === "courses" 
              ? ["id", "name", "duration", "lessons", "xp_reward"] 
              : ["student_id", "badge", "date"];
        }
      } else {
        columns = columnsStr.split(",").map(c => c.trim());
      }

      const finalRows = rows.map(row => {
        const projected = {};
        columns.forEach(col => {
          projected[col] = row[col] !== undefined ? row[col] : null;
        });
        return projected;
      });

      return {
        success: true,
        columns,
        rows: finalRows,
        rowCount: finalRows.length
      };
    }

    // 2. INSERT query
    if (q.startsWith("insert")) {
      return {
        success: true,
        message: "Query completed successfully. Row inserted (sandbox mock).",
        rowCount: 1,
        rows: [],
        columns: []
      };
    }

    // 3. UPDATE/DELETE query
    if (q.startsWith("update") || q.startsWith("delete")) {
      return {
        success: true,
        message: "Query completed successfully. Sandbox updated (no changes persist on disk).",
        rowCount: 1,
        rows: [],
        columns: []
      };
    }

  } catch (err) {
    return {
      success: false,
      error: `SQL Engine Exception: ${err.message}`
    };
  }

  return {
    success: false,
    error: "SQL Parser Error: Unhandled query condition."
  };
};
