// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchImageByTextRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to deduplicate data based on the ProductId field during the search.
   * 
   * @example
   * false
   */
  distinctProductId?: boolean;
  /**
   * @remarks
   * The filter condition. The supported operators for int_attr are in, not in, greater than (>), greater than or equal to (>=), less than (<), less than or equal to (<=), and equal to (=). The supported operators for str_attr are in, not in, equal to (=), and not equal to (!=). You can use AND and OR to connect multiple conditions.
   * Examples:
   * - int_attr >= 100.
   * - str_attr != "value1".
   * - int_attr = 1000 AND str_attr = "value1".
   * 
   * > The filter condition can be up to 4,096 characters in length.
   * 
   * @example
   * int_attr=1000 AND str_attr="value1"
   */
  filter?: string;
  /**
   * @remarks
   * The name of the Image Search instance. The name can be up to 20 characters in length.
   * If you have already purchased an Image Search instance, you can log on to the [Image Search console](https://imagesearch.console.aliyun.com/) to view the instance name.
   * If you have not purchased an Image Search instance, refer to [Activate the service](https://help.aliyun.com/document_detail/179178.html) and [Create an instance](https://help.aliyun.com/document_detail/66569.html).
   * > The instance name is different from the instance ID. Make sure that you use the correct value.
   * 
   * This parameter is required.
   * 
   * @example
   * demoinstance1
   */
  instanceName?: string;
  /**
   * @remarks
   * The number of results to return. Valid values: 1 to 100. Default value: 10.
   * 
   * @example
   * 10
   */
  num?: number;
  /**
   * @remarks
   * The similarity score threshold. If you specify this parameter, only the information about images whose similarity scores are greater than or equal to the threshold is returned. Valid values: 0.00 to 1.00. The value can be accurate to two decimal places. Default value: 0.00.
   * 
   * @example
   * 0.50
   */
  scoreThreshold?: string;
  /**
   * @remarks
   * The starting position of the results to return. Valid values: 0 to 499. Default value: 0.
   * 
   * @example
   * 0
   */
  start?: number;
  /**
   * @remarks
   * The descriptive text used to search for images. Both Chinese and English are supported.
   * 
   * > The text can be up to 512 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * A blue shirt
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      distinctProductId: 'DistinctProductId',
      filter: 'Filter',
      instanceName: 'InstanceName',
      num: 'Num',
      scoreThreshold: 'ScoreThreshold',
      start: 'Start',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      distinctProductId: 'boolean',
      filter: 'string',
      instanceName: 'string',
      num: 'number',
      scoreThreshold: 'string',
      start: 'number',
      text: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

