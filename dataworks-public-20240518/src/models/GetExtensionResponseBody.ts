// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetExtensionResponseBodyExtensionBindEventList extends $dara.Model {
  /**
   * @remarks
   * The code of the extension point event. You can use this value as the EventCode parameter for ListEnabledExtensionsForProject.
   * 
   * @example
   * commit-file
   */
  eventCode?: string;
  /**
   * @remarks
   * The name of the extension point event.
   * 
   * @example
   * Pre-submission event for a file
   */
  eventName?: string;
  static names(): { [key: string]: string } {
    return {
      eventCode: 'EventCode',
      eventName: 'EventName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventCode: 'string',
      eventName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetExtensionResponseBodyExtensionEventCategoryList extends $dara.Model {
  /**
   * @remarks
   * The code of the event category. A single category can contain multiple extension point events.
   * 
   * @example
   * file-change
   */
  categoryCode?: string;
  /**
   * @remarks
   * The name of the event category.
   * 
   * @example
   * File change
   */
  categoryName?: string;
  static names(): { [key: string]: string } {
    return {
      categoryCode: 'CategoryCode',
      categoryName: 'CategoryName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryCode: 'string',
      categoryName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetExtensionResponseBodyExtension extends $dara.Model {
  /**
   * @remarks
   * The list of extension point events bound to the extension.
   */
  bindEventList?: GetExtensionResponseBodyExtensionBindEventList[];
  /**
   * @remarks
   * The URL of the details page configured by the extension developer to view check details.
   * 
   * @example
   * https://example.com/sql-check/details
   */
  detailUrl?: string;
  /**
   * @remarks
   * The list of categories to which the events bound to the extension belong.
   */
  eventCategoryList?: GetExtensionResponseBodyExtensionEventCategoryList[];
  /**
   * @remarks
   * The unique code of the extension. You can use this code to query details, or enable or disable the extension in a workspace.
   * 
   * @example
   * a12bc3456789426e9f013ab456789def
   */
  extensionCode?: string;
  /**
   * @remarks
   * The feature description of the extension.
   * 
   * @example
   * Checks whether the code complies with team specifications before an SQL file is submitted
   */
  extensionDesc?: string;
  /**
   * @remarks
   * The name of the extension.
   * 
   * @example
   * SQL submission specification check
   */
  extensionName?: string;
  /**
   * @remarks
   * The URL of the help documentation for the extension.
   * 
   * @example
   * https://example.com/sql-check/guide
   */
  helpDocUrl?: string;
  /**
   * @remarks
   * The extension options defined by the developer, represented as a JSON string. For more information, see [Define options for an extension](https://www.alibabacloud.com/help/en/dataworks/user-guide/define-options-for-an-extension).
   * 
   * @example
   * {"type":"object","properties":{"maxLength":{"type":"string","title":"Maximum SQL length","x-decorator":"FormItem","x-component":"Input"}}}
   */
  optionSetting?: string;
  /**
   * @remarks
   * The parameter settings of the extension, which can be used to limit the scope of application. For more information, see [Configure extension parameters](https://www.alibabacloud.com/help/en/dataworks/user-guide/configure-extension-parameters).
   * 
   * @example
   * extension.project.disabled=123458
   */
  parameterSetting?: string;
  /**
   * @remarks
   * The ID of the test workspace specified during extension registration. To check whether the extension applies in a workspace, use the ID of the target workspace.
   * 
   * @example
   * 123457
   */
  projectTesting?: number;
  /**
   * @remarks
   * The status of the extension. Valid values:
   * - 0: testing.
   * - 1: online.
   * - 2: disabled.
   * - 3: invalid.
   * - 4: pending approval.
   * - 5: approved.
   * - 6: rejected.
   * To check whether the extension is enabled in a workspace, call the ListEnabledExtensionsForProject operation.
   * 
   * @example
   * 1
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      bindEventList: 'BindEventList',
      detailUrl: 'DetailUrl',
      eventCategoryList: 'EventCategoryList',
      extensionCode: 'ExtensionCode',
      extensionDesc: 'ExtensionDesc',
      extensionName: 'ExtensionName',
      helpDocUrl: 'HelpDocUrl',
      optionSetting: 'OptionSetting',
      parameterSetting: 'ParameterSetting',
      projectTesting: 'ProjectTesting',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindEventList: { 'type': 'array', 'itemType': GetExtensionResponseBodyExtensionBindEventList },
      detailUrl: 'string',
      eventCategoryList: { 'type': 'array', 'itemType': GetExtensionResponseBodyExtensionEventCategoryList },
      extensionCode: 'string',
      extensionDesc: 'string',
      extensionName: 'string',
      helpDocUrl: 'string',
      optionSetting: 'string',
      parameterSetting: 'string',
      projectTesting: 'number',
      status: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.bindEventList)) {
      $dara.Model.validateArray(this.bindEventList);
    }
    if(Array.isArray(this.eventCategoryList)) {
      $dara.Model.validateArray(this.eventCategoryList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetExtensionResponseBody extends $dara.Model {
  /**
   * @remarks
   * The detailed information about the extension. This object may not be returned if the specified code does not exist.
   */
  extension?: GetExtensionResponseBodyExtension;
  /**
   * @remarks
   * The unique identifier of the request. Provide this value when you troubleshoot issues.
   * 
   * @example
   * 4BFA702A-9F6B-4ACF-81B5-0E6EF10EE822
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      extension: 'Extension',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      extension: GetExtensionResponseBodyExtension,
      requestId: 'string',
    };
  }

  validate() {
    if(this.extension && typeof (this.extension as any).validate === 'function') {
      (this.extension as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

