// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDatasetsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Filters datasets by a substring of the dataset name. If omitted, no name filtering is applied. Wildcards are treated as literal characters.
   * 
   * @example
   * product_faq_dataset
   */
  datasetName?: string;
  /**
   * @remarks
   * Filters datasets by labels.
   * 
   * @example
   * {
   * 	"Agent": ["Member Marketing"]
   * }
   */
  labelsShrink?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page. Valid values: 1 to 100. Default value: 100.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. You do not need to specify this parameter in the first request. For subsequent requests, pass the nextToken returned in the previous response.
   * 
   * @example
   * RsfoUqpOJd5nd0F1e4OquY/7dKNGp1JMgsKtvCagmtY=
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      datasetName: 'datasetName',
      labelsShrink: 'labels',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      datasetName: 'string',
      labelsShrink: 'string',
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

