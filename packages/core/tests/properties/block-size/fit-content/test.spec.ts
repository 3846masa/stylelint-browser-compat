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
        block-size: -moz-fit-content;
      }
    `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.block-size.fit-content',
        '"fit-content" value specified as block-size',
        'Firefox 40',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/block-size',
      ),
    },
    {
      code: stripIndent`
        #id {
          block-size: fit-content;
        }
      `,
      line: 2,
      column: 15,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.block-size.fit-content',
        '"fit-content" value specified as block-size',
        'Firefox 40',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/block-size',
      ),
    },
  ],
});
