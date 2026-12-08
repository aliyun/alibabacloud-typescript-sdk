// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RunNotifyComponentWithMessageCenterRequest extends $dara.Model {
  /**
   * @remarks
   * The action name of the playbook.
   * 
   * This parameter is required.
   * 
   * @example
   * notifyByMessageCenter
   */
  actionName?: string;
  /**
   * @remarks
   * The user ID of the message recipient.
   * 
   * This parameter is required.
   * 
   * @example
   * 146789xxxx733152
   */
  aliuid?: string;
  /**
   * @remarks
   * **[Deprecated]** The resource instance ID. This parameter is deprecated and no longer used.
   * 
   * @example
   * 1
   */
  assetId?: string;
  /**
   * @remarks
   * The list of channel types. If this parameter is not specified, messages are sent through all channels configured for the message event. By default, this parameter is left empty.
   */
  channelTypeList?: string[];
  /**
   * @remarks
   * The component name of the playbook.
   * 
   * This parameter is required.
   * 
   * @example
   * NotifyMessage
   */
  componentName?: string;
  /**
   * @remarks
   * The message event ID. Valid values:
   * - yundun_soar_incident_generate: incident generation
   * - yundun_soar_alert_generate: alert generation
   * - yundun_soar_incident_update: incident update
   * 
   * This parameter is required.
   * 
   * @example
   * yundun_soar_incident_generate
   */
  eventId?: string;
  /**
   * @remarks
   * The language type for the request and response messages. Valid values:
   * - **zh** (default): Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The node name of the playbook.
   * 
   * This parameter is required.
   * 
   * @example
   * notify_message
   */
  nodeName?: string;
  /**
   * @remarks
   * The template parameters of the message event.
   * - Incident generation: aliyunUID, incidentName, incidentID, startTime
   * - Alert generation: aliyunUID, alertName, alertID, startTime
   * - Incident update: aliyunUID, incidentName, incidentID, startTime, endTime, status, level
   * 
   * @example
   * {"startTime":"test222","incidentName":"test123","incidentID":"teset123"}
   */
  params?: string;
  /**
   * @remarks
   * The UUID of the playbook.
   * >You can call the [DescribePlaybooks](~~DescribePlaybooks~~) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * c5c88b5e-97ca-435d-8c20-xxxxxx
   */
  playbookUuid?: string;
  /**
   * @remarks
   * The user ID of the member to which the administrator switches the view.
   * 
   * @example
   * 1467894xxx733152
   */
  roleFor?: number;
  /**
   * @remarks
   * The view type. Valid values:
   * 
   * - 0 (default): the view of the current Alibaba Cloud account.
   * - 1: the view of all accounts within the enterprise.
   * 
   * @example
   * 0
   */
  roleType?: string;
  static names(): { [key: string]: string } {
    return {
      actionName: 'ActionName',
      aliuid: 'Aliuid',
      assetId: 'AssetId',
      channelTypeList: 'ChannelTypeList',
      componentName: 'ComponentName',
      eventId: 'EventId',
      lang: 'Lang',
      nodeName: 'NodeName',
      params: 'Params',
      playbookUuid: 'PlaybookUuid',
      roleFor: 'RoleFor',
      roleType: 'RoleType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionName: 'string',
      aliuid: 'string',
      assetId: 'string',
      channelTypeList: { 'type': 'array', 'itemType': 'string' },
      componentName: 'string',
      eventId: 'string',
      lang: 'string',
      nodeName: 'string',
      params: 'string',
      playbookUuid: 'string',
      roleFor: 'number',
      roleType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.channelTypeList)) {
      $dara.Model.validateArray(this.channelTypeList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

