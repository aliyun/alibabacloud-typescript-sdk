// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTranslatedFileUrlResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The file download URL.
   * 
   * @example
   * https://gtm-translate-service-prod.oss-cn-zhangjiakou.aliyuncs.com/translations/replaced/a_file_992736840.pptx?Expires=1782738716&OSSAccessKeyId=STS.NZm6TgFWU2sgpBxs2UD154B9w&Signature=uPORIIsYjiwRFzoyNUN8Htnwdfc%3D&security-token=CAIS3gJ1q6Ft5B2yfSjIr5nYfe7Tq4h0hbGMcmTJlzIASL4Z24eSlTz2IHhMf3FtAuwft%2FU0mWFW7foSlrp6SJtIXleCZtF94oxN9h2gb4fb4woBanWd08%2FLI3OaLjKm9u2wCryLYbGwU%2FOpbE%2B%2B5U0X6LDmdDKkckW4OJmS8%2FBOZcgWWQ%2FKBlgvRq0hRG1YpdQdKGHaONu0LxfumRCwNkdzvRdmgm4NgsbWgO%2Fks0OC1ACnmrdM%2FdupesL0MPMBZskvD42Hu8VtbbfE3SJq7BxHybx7lqQs%2B02c5onGWwQKv0zfYrGJo4M0cF9jLqcmHutYtvH6jvlxpuGWjInt1RdGMKRHXj7YAZy63dDYCHRtm2ect12R0R3spTPvXvGd22tMCfkrqw7Ahz2PACvRGM5dh0AbW042tZHwaHNHYcJrPu9YH1QLobvGc7TkCSYBIdG7lRJ8EPtayyu0U3F2gASJGhqAATkIHCzHZWyr%2F8WJFcinsIxuI8iYoH3pOTZ2HJgDW38Zbu0NqMZmH%2BbRahVPiN7s4ckYmF50hCbgXt%2BdD9R6jB%2BkNufrVtN%2FAVgRMLOeEn2FZF0CCLlyjaIqq8QIxaPpDSLxpV6wZSh5enenoKm%2B1wunWRdd0gwG03k%2F4RCcDbb%2FIAA%3D
   */
  downloadUrl?: string;
  /**
   * @remarks
   * The expiration time. Unit: milliseconds.
   * 
   * @example
   * 1774147442
   */
  expireTime?: number;
  /**
   * @remarks
   * The name of the file.
   * 
   * @example
   * translated_a_file.pptx
   */
  fileName?: string;
  /**
   * @remarks
   * The ASS file name.
   * 
   * @example
   * source (16).ass
   */
  subtitleAssFileName?: string;
  /**
   * @remarks
   * The ASS download URL.
   * 
   * @example
   * https://gtm-translate-service-pre.oss-cn-zhangjiakou.aliyuncs.com/video-translate/subtitle/vt-51870/final.ass?Expires=1798536698&OSSAccessKeyId=STS.jq4DD8Z67V6VgPgHXU3duaCZP&Signature=9IBfMv5Qa09uwTtGGMJWixsUBD0%3D&response-content-disposition=attachment%3B%20filename%3D%22%3D%3FUTF-8%3FQ%3Fsource_%2816%29.ass%3F%3D%22%3B%20filename%2A%3DUTF-8%27%27source%2520%252816%2529.ass&security-token=CAIS4AJ1q6Ft5B2yfSjIi7KBD%2F6Mt%2BkW4fS9ZXbWrFgAP%2BtZjobxsjz2IHhMf3FtAuwft%2FU0mWFW7foSlrp6SJtIXleCZtF94oxN9h2gb4fb43IaZUDA1M%2FLI3OaLjKm9u2wCryLYbGwU%2FOpbE%2B%2B5U0X6LDmdDKkckW4OJmS8%2FBOZcgWWQ%2FKBlgvRq0hRG1YpdQdKGHaONu0LxfumRCwNkdzvRdmgm4NgsbWgO%2Fks0OC1ACnmrdM%2FdupesL0MPMBZskvD42Hu8VtbbfE3SJq7BxHybx7lqQs%2B02c5onGWwQKv0zfYrGJo4M0cF9jLqcmHutYtvH6jvlxpuGWjInt1RdGMKRHXj7YAZy63dDYCHRtm2ect12R0R3upTPvXvGd22tMCfnLKtSLbj%2FAUkhq%2FxoRZDvsOJGp8k7co%2FvTJGN9OGj%2FMHO0DrgBNCNbzrF2rmTzOlx7RXREhChzX0JSE8q%2BGsduGoABDVEFSVpy9q1767pcyiwTgM%2FAnr34kF%2FJgKs0YHBXX%2BK%2F4Pmp7ETg1kx0ctlN%2FTfkDON9qJpslG88aDodJ8UG0vAavX0jMac15lyc9PRXX3ejYTPl%2Fn2Q3C6wDkf6f68Sbui3ruCPLy%2FbK3ZZmWHi1hbXCWGNWg%2FHq1ZOa%2BzUclUgAA%3D%3D
   */
  subtitleAssUrl?: string;
  /**
   * @remarks
   * The SRT file name.
   * 
   * @example
   * source (16).srt
   */
  subtitleSrtFileName?: string;
  /**
   * @remarks
   * The SRT download URL.
   * 
   * @example
   * https://gtm-translate-service-pre.oss-cn-zhangjiakou.aliyuncs.com/video-translate/subtitle/vt-51870/final.srt?Expires=1798536698&OSSAccessKeyId=STS.jq4DD8Z67V6VgPgHXU3duaCZP&Signature=ZFT%2BfM4%2Be0RVAgdHMqD4LStbFG0%3D&response-content-disposition=attachment%3B%20filename%3D%22%3D%3FUTF-8%3FQ%3Fsource_%2816%29.srt%3F%3D%22%3B%20filename%2A%3DUTF-8%27%27source%2520%252816%2529.srt&security-token=CAIS4AJ1q6Ft5B2yfSjIi7KBD%2F6Mt%2BkW4fS9ZXbWrFgAP%2BtZjobxsjz2IHhMf3FtAuwft%2FU0mWFW7foSlrp6SJtIXleCZtF94oxN9h2gb4fb43IaZUDA1M%2FLI3OaLjKm9u2wCryLYbGwU%2FOpbE%2B%2B5U0X6LDmdDKkckW4OJmS8%2FBOZcgWWQ%2FKBlgvRq0hRG1YpdQdKGHaONu0LxfumRCwNkdzvRdmgm4NgsbWgO%2Fks0OC1ACnmrdM%2FdupesL0MPMBZskvD42Hu8VtbbfE3SJq7BxHybx7lqQs%2B02c5onGWwQKv0zfYrGJo4M0cF9jLqcmHutYtvH6jvlxpuGWjInt1RdGMKRHXj7YAZy63dDYCHRtm2ect12R0R3upTPvXvGd22tMCfnLKtSLbj%2FAUkhq%2FxoRZDvsOJGp8k7co%2FvTJGN9OGj%2FMHO0DrgBNCNbzrF2rmTzOlx7RXREhChzX0JSE8q%2BGsduGoABDVEFSVpy9q1767pcyiwTgM%2FAnr34kF%2FJgKs0YHBXX%2BK%2F4Pmp7ETg1kx0ctlN%2FTfkDON9qJpslG88aDodJ8UG0vAavX0jMac15lyc9PRXX3ejYTPl%2Fn2Q3C6wDkf6f68Sbui3ruCPLy%2FbK3ZZmWHi1hbXCWGNWg%2FHq1ZOa%2BzUclUgAA%3D%3D
   */
  subtitleSrtUrl?: string;
  /**
   * @remarks
   * Indicates whether credits need to be topped up. A value of true indicates that the balance is insufficient during freezing. A value of false indicates that the download URL of the translated file is successfully obtained.
   */
  topUpRequired?: boolean;
  static names(): { [key: string]: string } {
    return {
      downloadUrl: 'DownloadUrl',
      expireTime: 'ExpireTime',
      fileName: 'FileName',
      subtitleAssFileName: 'SubtitleAssFileName',
      subtitleAssUrl: 'SubtitleAssUrl',
      subtitleSrtFileName: 'SubtitleSrtFileName',
      subtitleSrtUrl: 'SubtitleSrtUrl',
      topUpRequired: 'TopUpRequired',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downloadUrl: 'string',
      expireTime: 'number',
      fileName: 'string',
      subtitleAssFileName: 'string',
      subtitleAssUrl: 'string',
      subtitleSrtFileName: 'string',
      subtitleSrtUrl: 'string',
      topUpRequired: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTranslatedFileUrlResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code.
   * 
   * @example
   * success
   */
  code?: string;
  /**
   * @remarks
   * The business data.
   */
  data?: GetTranslatedFileUrlResponseBodyData;
  /**
   * @remarks
   * The return message.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 18D108E8-9625-5A26-BF0C-23EA0A2646B3
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetTranslatedFileUrlResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

