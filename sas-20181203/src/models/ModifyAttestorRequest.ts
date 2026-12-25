// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyAttestorRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the KMS key.
   * 
   * @example
   * key-********
   */
  keyId?: string;
  /**
   * @remarks
   * The region ID of the KMS key.
   * 
   * @example
   * cn-hangzhou
   */
  keyRegionId?: string;
  /**
   * @remarks
   * The ID of the KMS key version.
   * 
   * @example
   * key-****
   */
  keyVersionId?: string;
  /**
   * @remarks
   * The name of the attester.
   * > Note: This parameter is required. If it is not provided, the API returns an InvalidParam error (HTTP 400) with the error message "The parameter Name should not be empty".
   * 
   * @example
   * attestor-auto-ad5316
   */
  name?: string;
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * remark
   */
  remark?: string;
  resourceDirectoryAccountId?: number;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 1.2.XX.XX
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      keyId: 'KeyId',
      keyRegionId: 'KeyRegionId',
      keyVersionId: 'KeyVersionId',
      name: 'Name',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      resourceOwnerId: 'ResourceOwnerId',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyId: 'string',
      keyRegionId: 'string',
      keyVersionId: 'string',
      name: 'string',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      resourceOwnerId: 'number',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

