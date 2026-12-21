// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ExportCspmAiReportRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to forcibly re-export the report. Default value: `false`.
   */
  force?: boolean;
  /**
   * @remarks
   * The idempotency key.
   * 
   * @example
   * export-rpt-202605190001-001
   */
  idempotentKey?: string;
  /**
   * @remarks
   * The task ID of the CSPM AI report.
   * 
   * This parameter is required.
   * 
   * @example
   * rpt_202605190001
   */
  reportId?: string;
  static names(): { [key: string]: string } {
    return {
      force: 'Force',
      idempotentKey: 'IdempotentKey',
      reportId: 'ReportId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      force: 'boolean',
      idempotentKey: 'string',
      reportId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

