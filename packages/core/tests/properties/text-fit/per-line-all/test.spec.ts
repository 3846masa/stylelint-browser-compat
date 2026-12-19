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
        features: ['properties.text-fit'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          text-fit: per-line-all;
        }
      `,
      line: 2,
      column: 13,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.text-fit.per-line-all',
        '"per-line-all" value specified as text-fit',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/text-fit',
      ),
    },
  ],
});
