// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateChatFlowRequest extends $dara.Model {
  /**
   * @remarks
   * The business tenant code. Default value: ALICOM_OPAAS.
   * 
   * @example
   * ALICOM_OPAAS
   */
  bizCode?: string;
  /**
   * @remarks
   * The business extension information. Default value: an empty collection.
   * 
   * @example
   * {}
   */
  bizExtend?: { [key: string]: any };
  /**
   * @remarks
   * The source flow code.
   * 
   * @example
   * Sample value
   */
  createFromFlowCode?: string;
  /**
   * @remarks
   * The source flow version.
   * 
   * @example
   * Sample value
   */
  createFromFlowVersion?: string;
  /**
   * @remarks
   * The flow trigger type. Valid values:
   *  - TriggeredManually
   * - TriggeredByWhatsApp
   * - TriggeredByMessenger
   * - TriggeredByInstagram
   * - TriggeredByViber
   * 
   * @example
   * TriggeredByWhatsApp
   */
  flowTriggerType?: string;
  /**
   * @remarks
   * The lifecycle extension input parameters.
   * 
   * @deprecated
   */
  lifeCycleExtendData?: { [key: string]: string };
  /**
   * @remarks
   * The lifecycle extension input parameters.
   */
  lifeCycleExtendDataV2?: { [key: string]: any };
  /**
   * @remarks
   * The creation mode.
   * 
   * @example
   * AI
   */
  mode?: string;
  ownerId?: number;
  /**
   * @remarks
   * The remark of the flow.
   * 
   * @example
   * Trigger verification template delivery via API
   */
  remark?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The title of the flow.
   * 
   * @example
   * WhatsApp auto-reply
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      bizCode: 'BizCode',
      bizExtend: 'BizExtend',
      createFromFlowCode: 'CreateFromFlowCode',
      createFromFlowVersion: 'CreateFromFlowVersion',
      flowTriggerType: 'FlowTriggerType',
      lifeCycleExtendData: 'LifeCycleExtendData',
      lifeCycleExtendDataV2: 'LifeCycleExtendDataV2',
      mode: 'Mode',
      ownerId: 'OwnerId',
      remark: 'Remark',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      title: 'Title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizCode: 'string',
      bizExtend: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      createFromFlowCode: 'string',
      createFromFlowVersion: 'string',
      flowTriggerType: 'string',
      lifeCycleExtendData: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      lifeCycleExtendDataV2: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      mode: 'string',
      ownerId: 'number',
      remark: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      title: 'string',
    };
  }

  validate() {
    if(this.bizExtend) {
      $dara.Model.validateMap(this.bizExtend);
    }
    if(this.lifeCycleExtendData) {
      $dara.Model.validateMap(this.lifeCycleExtendData);
    }
    if(this.lifeCycleExtendDataV2) {
      $dara.Model.validateMap(this.lifeCycleExtendDataV2);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

