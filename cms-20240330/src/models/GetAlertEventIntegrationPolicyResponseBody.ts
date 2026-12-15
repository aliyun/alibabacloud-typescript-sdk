// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertEventIntegrationPolicyForView } from "./AlertEventIntegrationPolicyForView";


export class GetAlertEventIntegrationPolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The integration object.
   * 
   * @example
   * {
   *     "alertEventIntegrationPolicyId": "123123123123123123123",
   *     "alertEventIntegrationPolicyName": "My History",
   *     "createTime": 1749451889000,
   *     "defaultIntegrationRule": false,
   *     "description": "This is a note",
   *     "enabled": true,
   *     "token": "10-123123123123",
   *     "transformerSetting": [
   *       {
   *         "source": "data.subject",
   *         "target": "SUBJECT",
   *         "type": "SET_FIELD"
   *       },
   *       {
   *         "source": "data.severity",
   *         "target": "SEVERITY",
   *         "type": "SET_FIELD"
   *       },
   *       {
   *         "source": "data.startAlarmTime",
   *         "target": "TIME",
   *         "type": "SET_FIELD"
   *       },
   *       {
   *         "source": "data.source",
   *         "target": "SOURCE",
   *         "type": "SET_FIELD"
   *       },
   *       {
   *         "source": "data.status",
   *         "target": "STATUS",
   *         "type": "SET_FIELD"
   *       },
   *       {
   *         "labelKey": "mylables",
   *         "target": "LABELS",
   *         "type": "SET_FIELD",
   *         "value": "mytest001"
   *       },
   *       {
   *         "labelKey": "tags",
   *         "source": "data.resource.tags",
   *         "target": "RESOURCE_TAGS",
   *         "type": "SET_FIELD"
   *       }
   *     ],
   *     "type": "ALERT_CUSTOM",
   *     "updateTime": 1749611870000
   *   }
   */
  alertEventIntegrationPolicy?: AlertEventIntegrationPolicyForView;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 0B9377D9-C56B-5C2E-A8A4-A01D6CC3F4B8
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      alertEventIntegrationPolicy: 'alertEventIntegrationPolicy',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertEventIntegrationPolicy: AlertEventIntegrationPolicyForView,
      requestId: 'string',
    };
  }

  validate() {
    if(this.alertEventIntegrationPolicy && typeof (this.alertEventIntegrationPolicy as any).validate === 'function') {
      (this.alertEventIntegrationPolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

