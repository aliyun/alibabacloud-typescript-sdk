// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BindAxnRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the ASR model. Valid values:
   * 
   * - 7ee372834d2f4cc7ac0d0ab2d0ae1aac: the ID of the general-telephone-Mandarin Chinese model.
   * 
   * - 9b4afe3d224e4fa3bf963697113e2f77: the ID of the general-telephone-Cantonese model.
   * 
   * - 3655a6cb94764145a1f9a38a3c3b3b4b: the ID of the general-telephone-regional accent model.
   * 
   * @example
   * 7ee372834d2f4cc7ac0d0ab2d0ae1aac
   */
  ASRModelId?: string;
  /**
   * @remarks
   * The Automatic Speech Recognition (ASR) status. Valid values:
   * 
   * - **false**: disables ASR. This is the default value.
   * - **true**: enables ASR.
   * 
   * @example
   * true
   */
  ASRStatus?: boolean;
  /**
   * @remarks
   * The number display logic in the binding relationship. Fixed value: **1** (both the caller and the callee see the intermediate Number X).
   * 
   * > Due to carrier regulatory restrictions, the setting to display the real number during a call does not take effect.
   * 
   * @example
   * 1
   */
  callDisplayType?: number;
  /**
   * @remarks
   * The status of the single-call restriction. Valid values:
   * 
   * - **CONTROL_AX_DISABLE**: Number A cannot call Number X.
   * - **CONTROL_BX_DISABLE**: Number B cannot call Number X.
   * 
   * @example
   * CONTROL_AX_DISABLE
   */
  callRestrict?: string;
  /**
   * @remarks
   * The ringing duration. Unit: seconds.
   * 
   * @example
   * 10
   */
  callTimeout?: number;
  /**
   * @remarks
   * The city specified for selecting Number X.
   * 
   * > - If no available numbers in the specified city exist in the current number pool, or if this parameter is not specified, a number from another city is randomly assigned from the current number pool as Number X.
   * > - If the **Number X allocation mode** is set to **Strict match mode** and no eligible numbers exist, the system returns an allocation error.
   * 
   * @example
   * Shanghai
   */
  expectCity?: string;
  /**
   * @remarks
   * The expiration time of the binding relationship. Unit: seconds.
   * 
   * > The time must be at least 60 seconds later than the current time.
   * 
   * This parameter is required.
   * 
   * @example
   * 2021-09-05 12:00:00
   */
  expiration?: string;
  /**
   * @remarks
   * The extension field.
   * 
   * @example
   * {}
   */
  extend?: string;
  /**
   * @remarks
   * Specifies whether to record all calls generated for this binding relationship. Valid values:
   * 
   * - **true**: Records calls.
   * - **false**: Does not record calls. This is the default value.
   * 
   * @example
   * true
   */
  isRecordingEnabled?: boolean;
  /**
   * @remarks
   * The number type.
   * 
   * > This parameter was used for the legacy Alibaba Dayu customer number type. The Dayu platform has been fully migrated to the cloud. You can ignore this parameter.
   * 
   * @example
   * AXB_170
   */
  noType?: string;
  /**
   * @remarks
   * The external business extension field. This parameter is returned in the call record receipt message.
   * 
   * @example
   * abcdef
   */
  outId?: string;
  /**
   * @remarks
   * The external business ID.
   * 
   * @example
   * 34553330****
   */
  outOrderId?: string;
  ownerId?: number;
  /**
   * @remarks
   * Number A of the AXN private number.
   * Number A can be a mobile phone number or a landline number. If you use a landline number, you must add the area code. Do not add a hyphen between the area code and the phone number.
   * 
   * This parameter is required.
   * 
   * @example
   * 139****0000
   */
  phoneNoA?: string;
  /**
   * @remarks
   * Number B of the AXN private number. Number B can be a mobile phone number or a landline number. If you use a landline number, you must add the area code. Do not add a hyphen between the area code and the phone number.
   * > - When Number A dials Number X, the call is forwarded to Number B by default. If Number B is not set, the call cannot be connected.
   * > - When Number A dials Number X, the call is forwarded to Number B only when the **Number A callback mode** is set to **Default mode**. If it is not set to **Default mode**, the call cannot be connected.
   * > - To modify the **Number A callback mode**, go to [Number Pool Management](https://dyplsnext.console.aliyun.com/number-pool?resType=1) > filter by **AXN private number** > **Number Pool Management** > **Number A callback mode** > **Adjust Configuration**.
   * > - To update Number B, call the [UpdateSubscription](https://www.alibabacloud.com/help/en/pnp/developer-reference/api-dyplsapi-2017-05-25-updatesubscription) operation.
   * 
   * @example
   * 138****0000
   */
  phoneNoB?: string;
  /**
   * @remarks
   * Number X of the AXN private number. Number X is a private number that you have [purchased](https://dyplsnext.console.aliyun.com/numberbuy?spm=a2c4g.11186623.0.0.7e6449bbtiHP8m) in the console.
   * 
   * > If Number X is not specified, a number is randomly selected from the specified number pool based on the ExpectCity parameter and used as Number X.
   * 
   * @example
   * 139****1111
   */
  phoneNoX?: string;
  /**
   * @remarks
   * The key of the number pool. You can obtain the key on the [Number Pool Management](https://dyplsnext.console.aliyun.com/number-pool?spm=a2c4g.11186623.0.0.7e6449bbtiHP8m) page.
   * 
   * @example
   * FC2256****
   */
  poolKey?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * Settings for the corporate ringtone for dial-up to Number X after the AXN privacy number is attached.
   * 
   * Specify the **ringtone field** and the **ringtone encoding** for this parameter.
   * 
   * Valid values for the **ringtone field**:
   * - AXNRing_AB: the ringtone Settings played before the dial-up from Number A to Number X is connected (with a callback number).
   * - AXNRing_A: the ringtone Settings played before the dial-up from Number A to Number X is connected (without a callback number).
   * - AXNRing_N: the ringtone Settings played before the dial-up from Number N to Number X is connected.
   * - AXNRing_A_PICKUP: the ringtone Settings played after the dial-up from Number A to Number X is connected.
   * - AXNRing_N_PICKUP: the ringtone Settings played after the dial-up from Number N to Number X is connected.
   * - CALLED_PLAY_CODE: the audio played after the callee answers the dial-up (regardless of whether Number A or Number N initiates the dial-up).
   * 
   * **Ringtone encoding**:
   * 
   * You can obtain the corporate ringtone encoding on the [Corporate Ringtone Management](https://dyplsnext.console.aliyun.com/number-pool/ringtone?resType=1) page in the privacy protection console.
   * 
   * **Example**:
   * 
   * To configure the ringtone Settings played before the dial-up from Number A to Number X is connected (without a callback number), enter "AXNRing_A": "1000****1".
   * 
   * > The corporate ringtone prioritizes the ringtone Settings at the attach level. If no ringtone Settings are set at the attach level or the Settings do not take effect, the ringtone at the number pool level is used.
   * 
   * @example
   * {
   *   "AXNRing_N": "1000****1",
   *   "AXNRing_A": "1000****1"
   * }
   */
  ringConfig?: string;
  static names(): { [key: string]: string } {
    return {
      ASRModelId: 'ASRModelId',
      ASRStatus: 'ASRStatus',
      callDisplayType: 'CallDisplayType',
      callRestrict: 'CallRestrict',
      callTimeout: 'CallTimeout',
      expectCity: 'ExpectCity',
      expiration: 'Expiration',
      extend: 'Extend',
      isRecordingEnabled: 'IsRecordingEnabled',
      noType: 'NoType',
      outId: 'OutId',
      outOrderId: 'OutOrderId',
      ownerId: 'OwnerId',
      phoneNoA: 'PhoneNoA',
      phoneNoB: 'PhoneNoB',
      phoneNoX: 'PhoneNoX',
      poolKey: 'PoolKey',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      ringConfig: 'RingConfig',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ASRModelId: 'string',
      ASRStatus: 'boolean',
      callDisplayType: 'number',
      callRestrict: 'string',
      callTimeout: 'number',
      expectCity: 'string',
      expiration: 'string',
      extend: 'string',
      isRecordingEnabled: 'boolean',
      noType: 'string',
      outId: 'string',
      outOrderId: 'string',
      ownerId: 'number',
      phoneNoA: 'string',
      phoneNoB: 'string',
      phoneNoX: 'string',
      poolKey: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      ringConfig: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

