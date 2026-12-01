// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListContextDatabaseSyncPluginsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The authorization method.
   * 
   * @example
   * {"kind":"oauth","phases":["discovery"]}
   */
  authorization?: string;
  /**
   * @remarks
   * The display name.
   * 
   * @example
   * R&D team DingTalk data source
   */
  displayName?: string;
  /**
   * @remarks
   * The icon.
   * 
   * @example
   * /icons/dingtalk.svg
   */
  icon?: string;
  /**
   * @remarks
   * The plugin ID.
   * 
   * @example
   * dingtalk
   */
  id?: string;
  /**
   * @remarks
   * The plugin type. This operation returns only source plugins.
   * 
   * @example
   * source
   */
  kind?: string;
  /**
   * @remarks
   * The datasource config template. It is a JSON string and its structure varies depending on the plugin.
   * 
   * @example
   * {"hint":"Select the import scope","fields":[{"key":"folderIds","type":"string-list","label":"Folder / Document scope"}]}
   */
  sourceConfig?: string;
  /**
   * @remarks
   * Specifies whether the plugin allows users to append an egress allowlist (EgressAllowlist) for the connection. If this parameter is set to true, you can submit this field when creating or updating a connection. If this parameter is set to false or not returned, submitting this field returns a 400 egress_allowlist_not_supported error.
   */
  userEgressAllowlist?: boolean;
  /**
   * @remarks
   * Specifies whether the plugin requires users to specify an instance address (SourceDomain) for the connection. If this parameter is set to true, you must provide SourceDomain when creating a connection. If this parameter is set to false or not returned, submitting this field returns a 400 source_domain_not_supported error.
   */
  userSourceDomain?: boolean;
  /**
   * @remarks
   * The version.
   * 
   * @example
   * 1.0.0
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      authorization: 'Authorization',
      displayName: 'DisplayName',
      icon: 'Icon',
      id: 'Id',
      kind: 'Kind',
      sourceConfig: 'SourceConfig',
      userEgressAllowlist: 'UserEgressAllowlist',
      userSourceDomain: 'UserSourceDomain',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authorization: 'string',
      displayName: 'string',
      icon: 'string',
      id: 'string',
      kind: 'string',
      sourceConfig: 'string',
      userEgressAllowlist: 'boolean',
      userSourceDomain: 'boolean',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListContextDatabaseSyncPluginsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * success
   */
  code?: string;
  /**
   * @remarks
   * The query results.
   */
  data?: ListContextDatabaseSyncPluginsResponseBodyData[];
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 1
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The returned message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * FE9C65D7-930F-57A5-A207-8C396329****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: { 'type': 'array', 'itemType': ListContextDatabaseSyncPluginsResponseBodyData },
      httpStatusCode: 'number',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

