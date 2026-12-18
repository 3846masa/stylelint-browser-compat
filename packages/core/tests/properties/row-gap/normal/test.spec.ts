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
        features: ['properties.row-gap'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          row-gap: normal;
        }
      `,
      line: 2,
      column: 12,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.row-gap.normal',
        '"normal" value specified as row-gap',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/row-gap',
      ),
    },
  ],
});
