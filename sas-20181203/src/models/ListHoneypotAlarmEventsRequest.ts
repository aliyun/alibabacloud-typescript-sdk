// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListHoneypotAlarmEventsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies whether the event is handled. Default value: **a**. Valid values:
   * - **a**: All
   * - **y**: Handled 
   * - **n**: Unhandled
   * 
   * @example
   * a
   */
  dealed?: string;
  /**
   * @remarks
   * The destination IP address.
   * 
   * @example
   * 183.224.XX.XX
   */
  dstIp?: string;
  /**
   * @remarks
   * Specifies the maximum number of entries to return on each page when paging. The default number of entries per page is 100. If the PageSize parameter is left empty, 100 entries are returned by default.
   * > Set PageSize to a value up to 100.
   * 
   * @example
   * 100
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The list of risk levels.
   */
  riskLevelList?: string[];
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 185.224.XX.XX
   */
  srcIp?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      dealed: 'Dealed',
      dstIp: 'DstIp',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      riskLevelList: 'RiskLevelList',
      srcIp: 'SrcIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      dealed: 'string',
      dstIp: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      riskLevelList: { 'type': 'array', 'itemType': 'string' },
      srcIp: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.riskLevelList)) {
      $dara.Model.validateArray(this.riskLevelList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

