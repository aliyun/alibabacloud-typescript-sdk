// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitStoryboardShotGenerateResponseBodyArtifacts extends $dara.Model {
  /**
   * @remarks
   * The asset ID, which is the media asset ID obtained after registration.
   * 
   * @example
   * xxxx77i16crgqtn96ip914bmixxxx
   */
  assetId?: string;
  /**
   * @remarks
   * The asset name. The name of the same asset must remain consistent across consecutive calls.
   * 
   * @example
   * test_00x
   */
  name?: string;
  /**
   * @remarks
   * The asset status. Valid values: generating, completed, and failed.
   * 
   * @example
   * completed
   */
  status?: string;
  /**
   * @remarks
   * The asset type. Valid values: image, audio, video, document, mainBody, and editing.
   * 
   * @example
   * image
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      assetId: 'AssetId',
      name: 'Name',
      status: 'Status',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetId: 'string',
      name: 'string',
      status: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SubmitStoryboardShotGenerateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of output assets.
   * 
   * @example
   * [{"Status":"generating", "Type": "video", "Name": "shot_02"}]
   */
  artifacts?: SubmitStoryboardShotGenerateResponseBodyArtifacts[];
  /**
   * @remarks
   * The job ID.
   * 
   * @example
   * batch_cf547e0d29a94b5f
   */
  jobId?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 01A1A984-B0BB-5E82-BEF5-C3D137B80A9C
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      artifacts: 'Artifacts',
      jobId: 'JobId',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      artifacts: { 'type': 'array', 'itemType': SubmitStoryboardShotGenerateResponseBodyArtifacts },
      jobId: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.artifacts)) {
      $dara.Model.validateArray(this.artifacts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

