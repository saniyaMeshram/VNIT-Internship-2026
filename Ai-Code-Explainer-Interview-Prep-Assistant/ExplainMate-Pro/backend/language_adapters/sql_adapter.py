import sqlite3
import re
from typing import Any


def execute_sql(code: str) -> dict[str, Any]:
    """
    Execute SQL safely in an in-memory SQLite database.

    Returns:
        success
        output
        columns
        rows
        row_count
        error
    """

    connection = None

    try:
        connection = sqlite3.connect(":memory:")
        cursor = connection.cursor()

        # Split SQL statements while ignoring empty statements.
        statements = [
            statement.strip()
            for statement in re.split(r";\s*", code)
            if statement.strip()
        ]

        last_columns = []
        last_rows = []

        for statement in statements:

            # Execute the statement.
            cursor.execute(statement)

            # SELECT / PRAGMA / WITH queries can return rows.
            if cursor.description:
                last_columns = [
                    column[0]
                    for column in cursor.description
                ]

                last_rows = [
                    list(row)
                    for row in cursor.fetchall()
                ]

        connection.commit()

        # Create a readable text output as well.
        if last_columns:
            output_lines = [
                " | ".join(str(column) for column in last_columns)
            ]

            output_lines.append(
                "-" * max(
                    10,
                    len(output_lines[0])
                )
            )

            for row in last_rows:
                output_lines.append(
                    " | ".join(
                        str(value)
                        for value in row
                    )
                )

            output = "\n".join(output_lines)

        else:
            output = "SQL executed successfully."

        return {
            "success": True,
            "output": output,
            "columns": last_columns,
            "rows": last_rows,
            "row_count": len(last_rows),
            "error": "",
            "return_code": 0,
        }

    except Exception as error:

        return {
            "success": False,
            "output": "",
            "columns": [],
            "rows": [],
            "row_count": 0,
            "error": str(error),
            "return_code": 1,
        }

    finally:

        if connection is not None:
            connection.close()


# Compatibility aliases
execute_sql_adapter = execute_sql
run_sql = execute_sql