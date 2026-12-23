// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCustomizedStoryRequestCover extends $dara.Model {
  /**
   * @remarks
   * The URI of the cover image for the story.
   * 
   * This parameter is required.
   * 
   * @example
   * oss://test-bucket/test-object.jpg
   */
  URI?: string;
  static names(): { [key: string]: string } {
    return {
      URI: 'URI',
    };
  }

  static types(): { [key: string]: any } {
    return {
      URI: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCustomizedStoryRequestFiles extends $dara.Model {
  /**
   * @remarks
   * The URI of a file in the story.
   * 
   * This parameter is required.
   * 
   * @example
   * [
   *       {
   *             "URI": "oss://test-bucket/test-object_1.jpg"
   *       },
   * {
   *             "URI": "oss://test-bucket/test-object_2.jpg"
   *       }
   * ]
   */
  URI?: string;
  static names(): { [key: string]: string } {
    return {
      URI: 'URI',
    };
  }

  static types(): { [key: string]: any } {
    return {
      URI: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateCustomizedStoryRequest extends $dara.Model {
  /**
   * @remarks
   * The cover of the story. You can specify an image as the cover for the custom story.
   * 
   * This parameter is required.
   */
  cover?: CreateCustomizedStoryRequestCover;
  /**
   * @remarks
   * The custom labels. These labels mark user-defined information for the story and can be used for retrieval.
   * 
   * @example
   * {
   *       "MyStoryLabel": "HolidayStory"
   * }
   */
  customLabels?: { [key: string]: any };
  /**
   * @remarks
   * The name of the dataset. For more information about how to obtain the name, see [Create a dataset](https://help.aliyun.com/document_detail/478160.html).
   * 
   * This parameter is required.
   * 
   * @example
   * dataset001
   */
  datasetName?: string;
  /**
   * @remarks
   * The list of files for the custom story. Each custom story supports up to 100 files.
   * 
   * This parameter is required.
   */
  files?: CreateCustomizedStoryRequestFiles[];
  /**
   * @remarks
   * The name of the project. For more information about how to obtain the name, see [Create a project](https://help.aliyun.com/document_detail/478153.html).
   * 
   * This parameter is required.
   * 
   * @example
   * immtest
   */
  projectName?: string;
  /**
   * @remarks
   * The name of the story.
   * 
   * This parameter is required.
   * 
   * @example
   * name1
   */
  storyName?: string;
  /**
   * @remarks
   * The subtype of the story. Specifies the subtype of the album story to generate. For type descriptions and valid values, see [Story types and subtypes](https://help.aliyun.com/document_detail/2743998.html).
   * 
   * This parameter is required.
   * 
   * @example
   * Solo
   */
  storySubType?: string;
  /**
   * @remarks
   * The type of the story. Specifies the type of the album story to generate. For type descriptions and valid values, see [Story types and subtypes](https://help.aliyun.com/document_detail/2743998.html).
   * 
   * This parameter is required.
   * 
   * @example
   * PeopleMemory
   */
  storyType?: string;
  static names(): { [key: string]: string } {
    return {
      cover: 'Cover',
      customLabels: 'CustomLabels',
      datasetName: 'DatasetName',
      files: 'Files',
      projectName: 'ProjectName',
      storyName: 'StoryName',
      storySubType: 'StorySubType',
      storyType: 'StoryType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cover: CreateCustomizedStoryRequestCover,
      customLabels: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      datasetName: 'string',
      files: { 'type': 'array', 'itemType': CreateCustomizedStoryRequestFiles },
      projectName: 'string',
      storyName: 'string',
      storySubType: 'string',
      storyType: 'string',
    };
  }

  validate() {
    if(this.cover && typeof (this.cover as any).validate === 'function') {
      (this.cover as any).validate();
    }
    if(this.customLabels) {
      $dara.Model.validateMap(this.customLabels);
    }
    if(Array.isArray(this.files)) {
      $dara.Model.validateArray(this.files);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

