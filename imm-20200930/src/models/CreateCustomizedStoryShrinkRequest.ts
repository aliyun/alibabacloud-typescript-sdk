// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCustomizedStoryShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The cover of the story. You can specify an image as the cover for the custom story.
   * 
   * This parameter is required.
   */
  coverShrink?: string;
  /**
   * @remarks
   * The custom labels. These labels mark user-defined information for the story and can be used for retrieval.
   * 
   * @example
   * {
   *       "MyStoryLabel": "HolidayStory"
   * }
   */
  customLabelsShrink?: string;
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
  filesShrink?: string;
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
      coverShrink: 'Cover',
      customLabelsShrink: 'CustomLabels',
      datasetName: 'DatasetName',
      filesShrink: 'Files',
      projectName: 'ProjectName',
      storyName: 'StoryName',
      storySubType: 'StorySubType',
      storyType: 'StoryType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      coverShrink: 'string',
      customLabelsShrink: 'string',
      datasetName: 'string',
      filesShrink: 'string',
      projectName: 'string',
      storyName: 'string',
      storySubType: 'string',
      storyType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

