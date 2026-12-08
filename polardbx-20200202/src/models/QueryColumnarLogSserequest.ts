// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryColumnarLogSSERequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the PolarDB-X instance for which you want to query the column store audit logs.
   * 
   * This parameter is required.
   * 
   * @example
   * pxc-********
   */
  DBInstanceName?: string;
  /**
   * @remarks
   * The maximum number of result rows to return for this request. Valid values: 1 to 10000. If this parameter is not specified, the SQL statement submitted by the caller is not additionally restricted, but it is still subject to the server-side Server-Sent Events (SSE) limit of 10,000 rows and the top-level LIMIT clause in the SQL statement.
   * 
   * @example
   * 1000
   */
  maxResultRows?: number;
  /**
   * @remarks
   * The region ID. It must be the same as the region where the SQLQuery service is deployed.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The read-only query statement to be executed. Only a single MySQL SELECT statement is supported. The queried table must be fully qualified in the polardbx_sls.<table_name> format. Only the following tables are supported: polardbx_sls.polardbx_log (kernel logs), polardbx_sls.slow_detail_log (slow query logs), polardbx_sls.slow_trans_log (slow transaction logs), and polardbx_sls.sql_audit_log (audit logs). Multi-statements, write operations, locks, user variables, dynamic placeholders, and reserved hints are not supported.
   * 
   * This parameter is required.
   * 
   * @example
   * SELECT * FROM polardbx_sls.sql_audit_log LIMIT 100
   */
  SQL?: string;
  static names(): { [key: string]: string } {
    return {
      DBInstanceName: 'DBInstanceName',
      maxResultRows: 'MaxResultRows',
      regionId: 'RegionId',
      SQL: 'SQL',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceName: 'string',
      maxResultRows: 'number',
      regionId: 'string',
      SQL: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

