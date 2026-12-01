// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Credential extends $dara.Model {
  /**
   * @remarks
   * sts ak
   * 
   * This parameter is required.
   * 
   * @example
   * STS.NTdbdgE5****
   */
  accessId?: string;
  /**
   * @remarks
   * The OSS path.
   * 
   * This parameter is required.
   * 
   * @example
   * uploads/spark/
   */
  dir?: string;
  /**
   * @remarks
   * The timeout period.
   * 
   * This parameter is required.
   * 
   * @example
   * 1893456000000
   */
  expire?: string;
  /**
   * @remarks
   * The OSS domain name.
   * 
   * This parameter is required.
   * 
   * @example
   * example-bucket.oss-cn-hangzhou.aliyuncs.com
   */
  host?: string;
  /**
   * @remarks
   * The OSS access policy.
   * 
   * This parameter is required.
   * 
   * @example
   * eyJleHBpcmF0aW9uIjoiMjAzMC0wMS0wMVQwMDowMDowMFoiLCJjb25kaXRpb25zIjpbWyJzdGFydHMtd2l0aCIsIiRrZXkiLCJ1cGxvYWRzL3NwYXJrLyJdXX0=
   */
  policy?: string;
  /**
   * @remarks
   * sts token
   * 
   * This parameter is required.
   * 
   * @example
   * CAIS7AF1q6Ft5B2y****
   */
  securityToken?: string;
  /**
   * @remarks
   * The OSS access signature.
   * 
   * This parameter is required.
   * 
   * @example
   * d6Hf7Gq4WnE2****
   */
  signature?: string;
  static names(): { [key: string]: string } {
    return {
      accessId: 'accessId',
      dir: 'dir',
      expire: 'expire',
      host: 'host',
      policy: 'policy',
      securityToken: 'securityToken',
      signature: 'signature',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessId: 'string',
      dir: 'string',
      expire: 'string',
      host: 'string',
      policy: 'string',
      securityToken: 'string',
      signature: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

