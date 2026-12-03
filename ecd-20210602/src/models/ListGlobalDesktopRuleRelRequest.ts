// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListGlobalDesktopRuleRelRequest extends $dara.Model {
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  bizRegionId?: string;
  /**
   * @remarks
   * Specifies whether the cloud desktop is bound.
   * 
   * @example
   * true
   */
  bound?: boolean;
  /**
   * @remarks
   * The business channel of WUYING Workspace.
   * 
   * @example
   * Enterprise
   */
  businessChannel?: string;
  /**
   * @remarks
   * The ID of the cloud desktop.
   * 
   * @example
   * ecd-asd194dajw1****
   */
  desktopId?: string;
  /**
   * @remarks
   * The name of the cloud desktop.
   * 
   * @example
   * desktop
   */
  desktopName?: string;
  /**
   * @remarks
   * The status of the cloud desktop.
   * 
   * @example
   * Running
   */
  desktopStatus?: string;
  /**
   * @remarks
   * The page number of the current page in a paging query.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The maximum number of entries to return per page in a paging query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The rule ID.
   * 
   * @example
   * bwr-de8e12dd9cc64f60966b6cba****
   */
  ruleId?: string;
  /**
   * @remarks
   * The rule type.
   * 
   * @example
   * ACTION_CONTROL
   */
  ruleType?: string;
  static names(): { [key: string]: string } {
    return {
      bizRegionId: 'BizRegionId',
      bound: 'Bound',
      businessChannel: 'BusinessChannel',
      desktopId: 'DesktopId',
      desktopName: 'DesktopName',
      desktopStatus: 'DesktopStatus',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      ruleId: 'RuleId',
      ruleType: 'RuleType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizRegionId: 'string',
      bound: 'boolean',
      businessChannel: 'string',
      desktopId: 'string',
      desktopName: 'string',
      desktopStatus: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      ruleId: 'string',
      ruleType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

