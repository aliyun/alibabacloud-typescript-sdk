// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentlessMaliciousFilesRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page in a paged query. This parameter is used for paging.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies whether the alert is handled. Valid values:
   * 
   * - Y: Handled.
   * - N: Unhandled.
   * 
   * @example
   * Y
   */
  dealed?: string;
  /**
   * @remarks
   * The event ID.
   * 
   * @example
   * 81****
   */
  eventId?: number;
  /**
   * @remarks
   * The name of the malicious file to query.
   * > Fuzzy search is supported.
   * 
   * @example
   * WebShell
   */
  fuzzyMaliciousName?: string;
  /**
   * @remarks
   * Specifies the language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The urgency levels. Separate multiple values with commas (,). Valid values:
   * 
   * - serious: Urgent.
   * - suspicious: Suspicious.
   * - remind: Reminder.
   * 
   * @example
   * remind,suspicious
   */
  levels?: string;
  /**
   * @remarks
   * The MD5 hash of the malicious file.
   * 
   * @example
   * d836968041f7683b5459****
   */
  maliciousMd5?: string;
  /**
   * @remarks
   * The alerting type.
   * 
   * If Lang is set to zh, valid values:
   * 
   * - WebShell: WebShell.
   * - 恶意软件: Malicious software.
   * - 恶意脚本: Malicious script.
   * 
   * If Lang is set to en, valid values:
   * 
   * - WebShell: WebShell.
   * - Malicious Software: Malicious software.
   * - Malicious Script: Malicious script.
   * 
   * @example
   * WebShell
   */
  maliciousType?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paged query. This parameter is used for paging.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: string;
  /**
   * @remarks
   * The asset information for the vulnerability query. You can specify the asset name, public IP address, or private IP address. Fuzzy search is supported.
   * 
   * @example
   * 192.168.XX.XX
   */
  remark?: string;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source of the file.
   */
  scanRange?: string[];
  /**
   * @remarks
   * The UUID of the asset.
   * 
   * @example
   * d2d94e8b-bb25-4744-8004-1e08a53c****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      dealed: 'Dealed',
      eventId: 'EventId',
      fuzzyMaliciousName: 'FuzzyMaliciousName',
      lang: 'Lang',
      levels: 'Levels',
      maliciousMd5: 'MaliciousMd5',
      maliciousType: 'MaliciousType',
      pageSize: 'PageSize',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scanRange: 'ScanRange',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      dealed: 'string',
      eventId: 'number',
      fuzzyMaliciousName: 'string',
      lang: 'string',
      levels: 'string',
      maliciousMd5: 'string',
      maliciousType: 'string',
      pageSize: 'string',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      scanRange: { 'type': 'array', 'itemType': 'string' },
      uuid: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.scanRange)) {
      $dara.Model.validateArray(this.scanRange);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

