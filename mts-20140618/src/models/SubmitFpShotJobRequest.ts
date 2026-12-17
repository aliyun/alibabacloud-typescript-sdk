// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitFpShotJobRequest extends $dara.Model {
  /**
   * @remarks
   * The video fingerprinting configuration. It is a JSON object. For more information, see [FpShotConfig details](https://help.aliyun.com/document_detail/93568.html).
   * 
   * This parameter is required.
   * 
   * @example
   * {
   *       "PrimaryKey": "12345****",
   *       "SaveType": "save",
   *       "FpDBId": "417f2ada5999daf****"
   * }
   */
  fpShotConfig?: string;
  /**
   * @remarks
   * The job input file URL. OSS URLs, HTTP URLs, and ApsaraVideo VOD media asset URLs are supported.
   * 
   * - OSS URL: an OSS triplet in JSON string format. Example: {"Bucket":"test-bucket","Location":"oss-cn-shanghai","Object":"test.mp4"}.
   * 
   * - HTTP URL: a publicly downloadable URL. Example: http://example-test-****.mp4.
   * 
   * - ApsaraVideo VOD media asset URL: a media asset ID in JSON string format. Example: {"MediaId":"99238***321"}.
   * 
   * 
   * 
   * 
   * > The region of the OSS bucket and the storage region of the media asset must be the same as the region of ApsaraVideo Media Processing (MPS).
   * 
   * This parameter is required.
   * 
   * @example
   * {"Bucket":"example-bucket-****","Location":"oss-cn-shanghai","Object":"example-****.flv"}
   */
  input?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the MPS queue. It is used to bind message notifications. You can obtain the ID by choosing **ApsaraVideo Media Processing console** > **Global Settings** > **MPS Queues**.
   * 
   * @example
   * 88c6ca184c0e47098a5b665e2a12****
   */
  pipelineId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The custom user data. The maximum length is 128 bytes. It cannot start with a special character.
   * 
   * @example
   * testid-****
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      fpShotConfig: 'FpShotConfig',
      input: 'Input',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pipelineId: 'PipelineId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fpShotConfig: 'string',
      input: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pipelineId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      userData: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

