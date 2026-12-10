// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAuditLogExportShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The idempotency token. The same token for the same instance returns the same export task.
   * 
   * This parameter is required.
   * 
   * @example
   * example-export-request-1
   */
  clientToken?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-example
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The end time of the export task. The time must be in RFC 3339 format.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The export format. Valid values: CSV, JSONL, and PARQUET. Default value: CSV.
   * 
   * @example
   * CSV
   */
  exportFormat?: string;
  /**
   * @remarks
   * The list of fields to export.
   * 
   * @example
   * ["account","db_name","sql_command_type"]
   */
  fieldsShrink?: string;
  /**
   * @remarks
   * The filter conditions. The conditions must be consistent with those in QueryAuditLogs.
   * 
   * @example
   * {"Operator":"EQ","Field":"account","Value":"example_user","Values":["example_user"],"Filters":[{"Operator":"EQ","Field":"account","Value":"example_user"}]}
   */
  filterShrink?: string;
  /**
   * @remarks
   * The list of sorting rules.
   * 
   * @example
   * [{"Field":"account","Direction":"DESC"}]
   */
  orderByShrink?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  /**
   * @remarks
   * The start time of the export task. The time must be in RFC 3339 format.
   * 
   * This parameter is required.
   * 
   * @example
   * 2026-12-01T00:00:00Z
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      DBInstanceId: 'DBInstanceId',
      endTime: 'EndTime',
      exportFormat: 'ExportFormat',
      fieldsShrink: 'Fields',
      filterShrink: 'Filter',
      orderByShrink: 'OrderBy',
      regionId: 'RegionId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      DBInstanceId: 'string',
      endTime: 'string',
      exportFormat: 'string',
      fieldsShrink: 'string',
      filterShrink: 'string',
      orderByShrink: 'string',
      regionId: 'string',
      startTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

