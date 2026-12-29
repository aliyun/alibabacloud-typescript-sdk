// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitStoryboardComposeResponseBodyArtifacts extends $dara.Model {
  /**
   * @remarks
   * The ID of the asset, which is the media asset ID obtained after registration.
   * 
   * @example
   * xxxx77i16crgqtn96ip914bmixxxx
   */
  assetId?: string;
  /**
   * @remarks
   * The name of the asset. The name of the same asset must remain consistent across calls.
   * 
   * @example
   * test_pre
   */
  name?: string;
  /**
   * @remarks
   * The status of the asset. Valid values: generating, completed, and failed.
   * 
   * @example
   * generating
   */
  status?: string;
  /**
   * @remarks
   * The Asset Type. Valid values: image, audio, video, document, mainBody, and editing.
   * 
   * @example
   * editing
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

export class SubmitStoryboardComposeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of assets.
   * 
   * @example
   * [{"Status":"generating","Type":"video","Name":"47_0b24835a7a474cb1ae59a654eb583b62"}]
   */
  artifacts?: SubmitStoryboardComposeResponseBodyArtifacts[];
  /**
   * @remarks
   * The job ID.
   * 
   * @example
   * d89255015be749b0a449f6f72c07eef0
   */
  jobId?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 01A1A98A-6958-53F5-A59C-4DBA1A688952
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
      artifacts: { 'type': 'array', 'itemType': SubmitStoryboardComposeResponseBodyArtifacts },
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

