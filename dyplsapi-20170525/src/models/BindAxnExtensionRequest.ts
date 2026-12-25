// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BindAxnExtensionRequest extends $dara.Model {
  /**
   * @remarks
   * The ASR model ID. Valid values:
   * 
   * - 7ee372834d2f4cc7ac0d0ab2d0ae1aac: General-Telephone-Mandarin Chinese model.
   * 
   * - 9b4afe3d224e4fa3bf963697113e2f77: General-Telephone-Cantonese model.
   * 
   * - 3655a6cb94764145a1f9a38a3c3b3b4b: General-Telephone-Regional accent model.
   * 
   * @example
   * 7ee372834d2f4cc7ac0d0ab2d0ae1aac
   */
  ASRModelId?: string;
  /**
   * @remarks
   * The ASR status. Valid values:
   * 
   * - **false**: Disabled. This is the default value.
   * - **true**: Enabled.
   * 
   * @example
   * true
   */
  ASRStatus?: boolean;
  /**
   * @remarks
   * Resets the number display logic in the binding relationship. Fixed value: **1**, which indicates that the intermediate X number is displayed for both the caller and the callee.
   * 
   * > Due to carrier regulatory restrictions, the setting to display the real number during a call does not take effect.
   * 
   * @example
   * 1
   */
  callDisplayType?: number;
  /**
   * @remarks
   * The call restriction status. Valid values:
   * 
   * - **CONTROL_AX_DISABLE**: The A number cannot call the X number.
   * - **CONTROL_BX_DISABLE**: The B number cannot call the X number.
   * 
   * @example
   * CONTROL_AX_DISABLE
   */
  callRestrict?: string;
  /**
   * @remarks
   * The city where you want to select the X number.
   * 
   * > - If no available numbers exist in the specified city in the current number pool, or if this parameter is not specified, the system randomly assigns a number from another city in the current number pool as the X number.
   * > - If the **X number allocation mode** is set to **Strict match mode**, the system returns an allocation error when no eligible numbers are available.
   * 
   * @example
   * Beijing
   */
  expectCity?: string;
  /**
   * @remarks
   * The expiration time of the binding relationship. The time is accurate to seconds.
   * > The expiration time must be at least 1 minute later than the current time.
   * 
   * This parameter is required.
   * 
   * @example
   * 2019-09-05 12:00:00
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
   * The extension number of the X number. The extension number must be 1 to 3 digits in length.
   * 
   * > If you specify the extension number, you must also specify the X number. This means that both the Extension and PhoneNoX parameters must be specified.
   * 
   * @example
   * 130
   */
  extension?: string;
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
   * abcdef
   */
  outOrderId?: string;
  ownerId?: number;
  /**
   * @remarks
   * The A number of the AXN extension number.
   * The A number can be a mobile phone number or a landline number. If you use a landline number, you must add the area code. Do not add a hyphen between the area code and the phone number.
   * 
   * This parameter is required.
   * 
   * @example
   * 139****0000
   */
  phoneNoA?: string;
  /**
   * @remarks
   * The B number of the AXN extension number.
   * 
   * The B number can be a mobile phone number or a landline number. If you use a landline number, you must add the area code. Do not add a hyphen between the area code and the phone number.
   * > - When the A number calls the X number, the call is forwarded to the B number by default. If the B number is not specified, the call cannot be connected.
   * > - When the A number calls the X number, the call is forwarded to the B number only when the **A number callback mode** is set to **Default mode**. Otherwise, the call cannot be connected.
   * > - To modify the **A number callback mode**, go to [Number Pool Management](https://dyplsnext.console.aliyun.com/number-pool?resType=1) > filter by **AXN extension number** > **Number pool management** > **A number callback mode** > **Adjust configuration**.
   * > - To update the B number, call the [UpdateSubscription](https://www.alibabacloud.com/help/en/pnp/developer-reference/api-dyplsapi-2017-05-25-updatesubscription) operation.
   * 
   * @example
   * 138****0000
   */
  phoneNoB?: string;
  /**
   * @remarks
   * The X number of the AXN extension number.
   * 
   * The X number is a privacy number that you have [purchased](https://dyplsnext.console.aliyun.com/numberbuy?spm=a2c4g.11186623.0.0.7e6449bbtiHP8m) in the console.
   * 
   * > If you do not specify the X number, the system randomly assigns a number from the specified number pool as the X number based on the ExpectCity parameter.
   * 
   * @example
   * 139****1111
   */
  phoneNoX?: string;
  /**
   * @remarks
   * The key of the number pool.
   * 
   * You can obtain the **number pool key** on the [Number Pool Management](https://dyplsnext.console.aliyun.com/number-pool?spm=a2c4g.11186623.0.0.7e6449bbtiHP8m) page in the Privacy Protection console.
   * 
   * @example
   * FC10000011111****
   */
  poolKey?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * Settings for the corporate color ringtone when making a dial-up call to the X number after you attach the AXN extension number.
   * 
   * Specify the **ringtone field** and **color ringtone encoding** for this parameter.
   * 
   * Valid values of the **ringtone field**:
   * - AXNRing_AB: The ringtone played before the call is connected when the A number makes a dial-up call to the X number and a dial-up number is available.
   * - AXNRing_A: The ringtone played before the call is connected when the A number makes a dial-up call to the X number and no dial-up number is available.
   * - AXNRing_N: The ringtone played before the call is connected when the N number makes a dial-up call to the X number.
   * - AXNRing_A_PICKUP: The ringtone played after the call is connected when the A number makes a dial-up call to the X number.
   * - AXNRing_N_PICKUP: The ringtone played after the call is connected when the N number makes a dial-up call to the X number.
   * - CALLED_PLAY_CODE: The ringtone played after the callee answers the call, regardless of whether the call is initiated from the A or N number.
   * 
   * **Color ringtone encoding**:
   * 
   * You can obtain the corporate color ringtone encoding on the [Corporate Color Ringtone Management](https://dyplsnext.console.aliyun.com/number-pool/ringtone?resType=1) page in the Privacy Protection console.
   * 
   * **Example**:
   * 
   * To set the ringtone played before the call is connected when the A number makes a dial-up call to the X number and no dial-up number is available, specify "AXNRing_A": "1000****1".
   * 
   * @example
   * {"AXNRing_N":"1000****1","AXNRing_A":"1000****1"}
   */
  ringConfig?: string;
  static names(): { [key: string]: string } {
    return {
      ASRModelId: 'ASRModelId',
      ASRStatus: 'ASRStatus',
      callDisplayType: 'CallDisplayType',
      callRestrict: 'CallRestrict',
      expectCity: 'ExpectCity',
      expiration: 'Expiration',
      extend: 'Extend',
      extension: 'Extension',
      isRecordingEnabled: 'IsRecordingEnabled',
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
      expectCity: 'string',
      expiration: 'string',
      extend: 'string',
      extension: 'string',
      isRecordingEnabled: 'boolean',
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

