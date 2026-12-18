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
        features: ['properties.anchor-name'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          anchor-name: none;
        }
      `,
      line: 2,
      column: 16,
      endLine: 2,
      endColumn: 20,
      message: messages.rejected(
        'properties.anchor-name.none',
        '"none" value specified as anchor-name',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/anchor-name',
      ),
    },
  ],
});
