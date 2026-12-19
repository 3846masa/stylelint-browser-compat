/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.block-size'],
      },
      browserslist: 'firefox 40',
    },
  ],
  reject: [
    {
      code: stripIndent`
      #id {
        block-size: -moz-max-content;
      }
    `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.block-size.max-content',
        '"max-content" value specified as block-size',
        'Firefox 40',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/block-size',
      ),
    },
    {
      code: stripIndent`
        #id {
          block-size: max-content;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.block-size.max-content',
        '"max-content" value specified as block-size',
        'Firefox 40',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/block-size',
      ),
    },
  ],
});
