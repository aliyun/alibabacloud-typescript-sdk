// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitStoryboardMaterialGenerateResponseBodyArtifacts extends $dara.Model {
  /**
   * @remarks
   * The artifact ID, which is the media asset ID obtained after registration.
   * 
   * @example
   * xxxx77i16crgqtn96ip914bmixxxx
   */
  assetId?: string;
  /**
   * @remarks
   * The artifact name. The name of the same artifact must remain consistent across consecutive calls.
   * 
   * @example
   * test_00x
   */
  name?: string;
  /**
   * @remarks
   * The artifact status. Valid values: generating, completed, failed.
   * 
   * @example
   * generating
   */
  status?: string;
  /**
   * @remarks
   * The asset type. Valid values: image, audio, video, document, mainBody, editing.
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

export class SubmitStoryboardMaterialGenerateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of artifacts.
   * 
   * @example
   * [{
   * "name":"inf"
   * }]
   */
  artifacts?: SubmitStoryboardMaterialGenerateResponseBodyArtifacts[];
  /**
   * @remarks
   * The job ID.
   * 
   * @example
   * batch_cc3434b015734059
   */
  jobId?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 01A1570B-1F60-5A60-8864-E45E1990B315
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
      artifacts: { 'type': 'array', 'itemType': SubmitStoryboardMaterialGenerateResponseBodyArtifacts },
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

