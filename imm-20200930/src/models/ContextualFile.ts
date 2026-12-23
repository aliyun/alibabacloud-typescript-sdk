// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { Element } from "./Element";


export class ContextualFile extends $dara.Model {
  /**
   * @remarks
   * ContentType
   * 
   * @example
   * text/x-imm-faq
   */
  contentType?: string;
  /**
   * @remarks
   * DatasetName
   * 
   * @example
   * test-dataset
   */
  datasetName?: string;
  /**
   * @remarks
   * Elements
   */
  elements?: Element[];
  /**
   * @remarks
   * MediaType
   * 
   * @example
   * document
   */
  mediaType?: string;
  /**
   * @remarks
   * OSSURI
   * 
   * @example
   * oss://test-bucket/test-object.jpg
   */
  OSSURI?: string;
  /**
   * @remarks
   * ObjectId
   * 
   * @example
   * 0939d7ed-73fa-4009-bbe6-fbbe07b92b2e
   */
  objectId?: string;
  /**
   * @remarks
   * OwnerId
   * 
   * @example
   * 1482910009923706
   */
  ownerId?: string;
  /**
   * @remarks
   * ProjectName
   * 
   * @example
   * test-project
   */
  projectName?: string;
  /**
   * @remarks
   * URI
   * 
   * @example
   * oss://test-bucket
   */
  URI?: string;
  static names(): { [key: string]: string } {
    return {
      contentType: 'ContentType',
      datasetName: 'DatasetName',
      elements: 'Elements',
      mediaType: 'MediaType',
      OSSURI: 'OSSURI',
      objectId: 'ObjectId',
      ownerId: 'OwnerId',
      projectName: 'ProjectName',
      URI: 'URI',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentType: 'string',
      datasetName: 'string',
      elements: { 'type': 'array', 'itemType': Element },
      mediaType: 'string',
      OSSURI: 'string',
      objectId: 'string',
      ownerId: 'string',
      projectName: 'string',
      URI: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.elements)) {
      $dara.Model.validateArray(this.elements);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

