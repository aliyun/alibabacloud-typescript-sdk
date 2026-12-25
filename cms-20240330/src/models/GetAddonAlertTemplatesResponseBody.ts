// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAddonAlertTemplatesResponseBodyRules extends $dara.Model {
  /**
   * @remarks
   * The annotations of the alert rule. Both keys and values are strings, which are used to supplement information such as alert descriptions.
   * 
   * @example
   * {"summary":"Scrape target unreachable"}
   */
  annotations?: { [key: string]: string };
  /**
   * @remarks
   * The duration for which the alert condition must be continuously met.
   * 
   * @example
   * 5m
   */
  duration?: string;
  /**
   * @remarks
   * The name of the group to which the alert rule belongs.
   * 
   * @example
   * infra_targets
   */
  group?: string;
  /**
   * @remarks
   * The labels of the alert rule. Both keys and values are strings, which can be used to filter rules.
   * 
   * @example
   * {"team":"platform"}
   */
  labels?: { [key: string]: string };
  /**
   * @remarks
   * The severity level of the alert rule.
   * 
   * @example
   * P4
   */
  level?: string;
  /**
   * @remarks
   * The message content in the alert rule template.
   * 
   * @example
   * Scrape target unreachable for 5 consecutive minutes
   */
  message?: string;
  /**
   * @remarks
   * The name of the alert rule.
   * 
   * @example
   * InstanceDown
   */
  name?: string;
  /**
   * @remarks
   * The PromQL expression used to determine whether the alert condition is met.
   * 
   * @example
   * up == 0
   */
  promQL?: string;
  static names(): { [key: string]: string } {
    return {
      annotations: 'annotations',
      duration: 'duration',
      group: 'group',
      labels: 'labels',
      level: 'level',
      message: 'message',
      name: 'name',
      promQL: 'promQL',
    };
  }

  static types(): { [key: string]: any } {
    return {
      annotations: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      duration: 'string',
      group: 'string',
      labels: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      level: 'string',
      message: 'string',
      name: 'string',
      promQL: 'string',
    };
  }

  validate() {
    if(this.annotations) {
      $dara.Model.validateMap(this.annotations);
    }
    if(this.labels) {
      $dara.Model.validateMap(this.labels);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAddonAlertTemplatesResponseBody extends $dara.Model {
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 7B8C9281-2EF4-4E5C-91A3-6CA31415A8F0
   */
  requestId?: string;
  /**
   * @remarks
   * The list of add-on alert rule templates. Each element corresponds to an alert rule.
   */
  rules?: GetAddonAlertTemplatesResponseBodyRules[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'requestId',
      rules: 'rules',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      rules: { 'type': 'array', 'itemType': GetAddonAlertTemplatesResponseBodyRules },
    };
  }

  validate() {
    if(Array.isArray(this.rules)) {
      $dara.Model.validateArray(this.rules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

