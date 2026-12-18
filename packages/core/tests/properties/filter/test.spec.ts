/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          filter: url("filters.svg#filter-id");
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 9,
      message: messages.rejected(
        'properties.filter',
        '"filter" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/filter',
      ),
    },
  ],
});
