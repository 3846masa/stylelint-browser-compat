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
        features: ['properties.scroll-padding-left'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          scroll-padding-left: auto;
        }
      `,
      line: 2,
      column: 24,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.scroll-padding-left.auto',
        '"auto" value specified as scroll-padding-left',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/scroll-padding-left',
      ),
    },
  ],
});
