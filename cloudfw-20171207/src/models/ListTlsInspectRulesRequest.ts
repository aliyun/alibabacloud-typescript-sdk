// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTlsInspectRulesRequest extends $dara.Model {
  /**
   * @remarks
   * The firewall association status of the TLS inspection policy. Valid values:
   * - **associated**: Associated.
   * - **unassociated**: Unassociated.
   * 
   * @example
   * associated
   */
  associationStatus?: string;
  /**
   * @remarks
   * The page number for paging during a paged query. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The Settings for paging in a paged query, specifying the number of entries to return on each page. Default value: 20, which indicates 20 entries per page. Maximum value: 50.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The source address for TLS inspection.
   * 
   * @example
   * 1.2.3.*
   */
  source?: string;
  /**
   * @remarks
   * The description of the TLS inspection policy. The description can be up to 256 characters in length.
   * 
   * @example
   * Description1
   */
  tlsInspectRuleDescription?: string;
  /**
   * @remarks
   * The ID of the TLS inspection policy.
   * 
   * @example
   * tir-ed0db721f*****ab262
   */
  tlsInspectRuleId?: string;
  /**
   * @remarks
   * Policy Name of the TLS inspection policy. Policy Name can be up to 256 characters in length.
   * 
   * @example
   * Name1
   */
  tlsInspectRuleName?: string;
  /**
   * @remarks
   * The status of the TLS inspection policy. Valid values:
   * - **enabled**: Enabled.
   * - **disabled**: Disabled.
   * 
   * @example
   * enabled
   */
  tlsInspectRuleStatus?: string;
  /**
   * @remarks
   * The ID of the TLS inspection scope.
   * 
   * @example
   * tis-861a86c******82d4
   */
  tlsInspectScopeId?: string;
  static names(): { [key: string]: string } {
    return {
      associationStatus: 'AssociationStatus',
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      source: 'Source',
      tlsInspectRuleDescription: 'TlsInspectRuleDescription',
      tlsInspectRuleId: 'TlsInspectRuleId',
      tlsInspectRuleName: 'TlsInspectRuleName',
      tlsInspectRuleStatus: 'TlsInspectRuleStatus',
      tlsInspectScopeId: 'TlsInspectScopeId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      associationStatus: 'string',
      currentPage: 'number',
      pageSize: 'number',
      source: 'string',
      tlsInspectRuleDescription: 'string',
      tlsInspectRuleId: 'string',
      tlsInspectRuleName: 'string',
      tlsInspectRuleStatus: 'string',
      tlsInspectScopeId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

