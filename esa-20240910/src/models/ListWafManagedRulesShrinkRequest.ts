// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListWafManagedRulesShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The attack type of the vulnerability prevention event. Valid values:
   * - SQL injection
   * - cross-site scripting (XSS)
   * - code execute
   * - CRLF
   * - local file inclusion (LFI)
   * - remote file inclusion (RFI)
   * - webshell
   * - Cross-site request forgery
   * - Other
   * - SEMA
   * 
   * This parameter is required.
   * 
   * @example
   * 11
   */
  attackType?: number;
  /**
   * @remarks
   * The ID of the WAF rule.
   * 
   * @example
   * 10000001
   */
  id?: number;
  /**
   * @remarks
   * The ID of the WAF instance.
   * 
   * @example
   * esa-site-awmmx25y2igw
   */
  instanceId?: string;
  /**
   * @remarks
   * The language type. The response is returned in this language. Valid values:
   * 
   * - **en**: English.
   * - **zh**: Chinese.
   * 
   * @example
   * zh
   */
  language?: string;
  /**
   * @remarks
   * The configuration of the managed rule set, in JSON string format.
   * 
   * This parameter includes the AttackType, ProtectionLevel, Action, and ManagedRules sub-fields. When ProtectionLevel is set to -1 (custom mode), you must specify the status and action of each rule by using the ManagedRules array.
   */
  managedRulesetShrink?: string;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The page size.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The currently saved protection level, which represents the existing configuration state in the database.
   * 
   * Valid values:
   * - -1: Custom mode.
   * - 1: Loose.
   * - 2: Medium.
   * - 3: Strict.
   * - 4: Super strict.
   * 
   * Difference from ManagedRuleset.ProtectionLevel: This field represents the currently effective configuration, whereas ManagedRuleset.ProtectionLevel represents the target value passed in the request.
   * 
   * @example
   * 1
   */
  protectionLevel?: number;
  /**
   * @remarks
   * The query conditions.
   * 
   * @example
   * {"Status":"on"}
   */
  queryArgsShrink?: string;
  /**
   * @remarks
   * The site ID. You can obtain the site ID by calling the [ListSites](https://help.aliyun.com/document_detail/2850189.html) operation.
   * 
   * > You must specify SiteId when you call this operation. If you do not specify this parameter, the operation returns a 400 InvalidParameter error.
   * 
   * @example
   * 1
   */
  siteId?: number;
  static names(): { [key: string]: string } {
    return {
      attackType: 'AttackType',
      id: 'Id',
      instanceId: 'InstanceId',
      language: 'Language',
      managedRulesetShrink: 'ManagedRuleset',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      protectionLevel: 'ProtectionLevel',
      queryArgsShrink: 'QueryArgs',
      siteId: 'SiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attackType: 'number',
      id: 'number',
      instanceId: 'string',
      language: 'string',
      managedRulesetShrink: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      protectionLevel: 'number',
      queryArgsShrink: 'string',
      siteId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

