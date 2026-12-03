// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyPortAutoCcStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Anti-DDoS Pro or Anti-DDoS Premium instance.
   * > You can call [DescribeInstanceIds](https://help.aliyun.com/document_detail/157459.html) to query the IDs of all Anti-DDoS Pro or Anti-DDoS Premium instances.
   * 
   * This parameter is required.
   * 
   * @example
   * ddoscoo-cn-mp91j1ao****
   */
  instanceId?: string;
  /**
   * @remarks
   * The mode of AI-based intelligent protection for non-website services. Valid values:
   * - **normal**: Normal.
   * - **loose**: Loose.
   * - **strict**: Strict.
   * 
   * This parameter is required.
   * 
   * @example
   * normal
   */
  mode?: string;
  /**
   * @remarks
   * The status of AI-based intelligent protection for non-website services. Valid values:
   * - **on**: enabled
   * - **off**: disabled
   * 
   * This parameter is required.
   * 
   * @example
   * on
   */
  switch?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'InstanceId',
      mode: 'Mode',
      switch: 'Switch',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      mode: 'string',
      switch: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

